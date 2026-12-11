import Entypo from '@expo/vector-icons/Entypo'
import { useCreateStore, useSelector } from "@tanstack/react-store"
import { Pressable, ScrollView, StyleSheet, Text, useWindowDimensions, View } from "react-native"
import {
  columnFilteringFeature,
  createColumnHelper,
  createFilteredRowModel,
  createPaginatedRowModel,
  createSortedRowModel,
  filterFn_includesString,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSortingFeature,
  sortFn_basic,
  sortFn_text,
  tableFeatures,
  useTable,
} from '@tanstack/react-table'
import { Remote } from "@/data/remote-data"
import { Rate } from "@/data/responses/rate-table-response"
import Button from "./Button"
import For from "./For"
import Show from "./Show"
import TextField from "./TextField"
import { tokens } from "@/helpers/tokens"

const features = tableFeatures({
    rowSortingFeature,
    rowPaginationFeature,
    columnFilteringFeature,
    globalFilteringFeature,
    sortedRowModel: createSortedRowModel(),
    paginatedRowModel: createPaginatedRowModel(),
    filteredRowModel: createFilteredRowModel(),
    sortFns: {
      basic: sortFn_basic,
      text: sortFn_text,
    },
    filterFns: {
      includesString: filterFn_includesString,
    },
})

const columnHelper = createColumnHelper<typeof features, Rate>()
const columns = columnHelper.columns([
    columnHelper.accessor((_, index) => index, {
        id: 'id',
        header: 'Lp.',
        sortFn: 'basic',
        enableGlobalFilter: false,
    }),
    columnHelper.accessor((row) => row.code, {
        id: 'code',
        header: 'Kod',
        sortFn: 'text',
    }),
    columnHelper.accessor((row) => row.currency, {
        id: 'currency',
        header: 'Waluta',
        sortFn: (a, b) => a.original.currency.localeCompare(b.original.currency, 'pl'),
    }),
    columnHelper.accessor((row) => row.bid, {
        id: 'bid',
        header: 'Bid',
        sortFn: 'basic',
    }),
    columnHelper.accessor((row) => row.ask, {
        id: 'ask',
        header: 'Ask',
        sortFn: 'basic',
    }),
])

type RateTableProps = Remote & {
    data: Rate[] | undefined
    onRetry?: () => void
}

const cellLineHeight = 20
const reservedBodyRows = 4
const emptyRates: Rate[] = []
const pageSizeFieldWidth = 96
const pageSizes = [5, 10, 25, 50]
const initialState = { pagination: { pageIndex: 0, pageSize: 10 } }

export default function RateTable({ data, isLoading, error, onRetry }: RateTableProps) {
    if (!data && isLoading) {
        return <RateTableContent data={emptyRates} isLoading />
    }

    if (!data && error) {
        return (
            <RateTableStatus
                title="Wystąpił błąd podczas wczytywania kursów"
                message="Coś poszło nie tak."
                onRetry={onRetry}
            />
        )
    }

    if (!data?.length) {
        return <RateTableStatus title="Tabela jest pusta" />
    }

    return <RateTableContent data={data} />
}

type RateTableStatusProps = {
    title: string
    message?: string
    onRetry?: () => void
    inTable?: boolean
}

function RateTableStatus({ title, message, onRetry, inTable = false }: RateTableStatusProps) {
    return (
        <View style={[styles.root, styles.status, inTable && styles.statusInTable]}>
            <Text accessibilityLiveRegion="polite" style={styles.statusTitle}>{title}</Text>
            <Show when={message !== undefined}>
                <Text style={styles.statusMessage}>{message}</Text>
            </Show>
            <Show when={onRetry !== undefined}>
                <Button title="Spróbuj ponownie" onPress={() => onRetry?.()} />
            </Show>
        </View>
    )
}

function RateTableContent({ data, isLoading = false }: { data: Rate[]; isLoading?: boolean }) {
    const pageSizeMenuStore = useCreateStore(false)
    const pageSizeMenuOpen = useSelector(pageSizeMenuStore, (open) => open)
    const closePageSizeMenu = () => pageSizeMenuStore.setState(() => false)
    const {
        fontScale
    } = useWindowDimensions()
    const cellHeight = Math.max(40, Math.ceil(cellLineHeight * fontScale) + 2 * tokens.spacing.md + tokens.borderWidth.sm)
    const topBarControlSize = { height: Math.max(44, cellHeight) }
    const minTableHeight = (reservedBodyRows + 1) * cellHeight + 2 * tokens.borderWidth.md
    const table = useTable({
        features,
        columns,
        data,
        initialState,
        sortDescFirst: false,
        enableSortingRemoval: true,
        enableMultiSort: false,
        globalFilterFn: 'includesString'
    })
    const rows = table.getRowModel().rows
    const { globalFilter, pagination: { pageIndex, pageSize } } = table.state
    const rowCount = table.getRowCount()
    const pageCount = table.getPageCount()
    const firstRow = rows.length > 0 ? pageIndex * pageSize + 1 : 0
    const lastRow = rows.length > 0 ? firstRow + rows.length - 1 : 0

    return (
        <View style={styles.root}>
            <View style={styles.tableLayout}>
                <View style={styles.topBar}>
                    <View style={styles.search}>
                        <TextField
                            editable={!isLoading}
                            inputStyle={topBarControlSize}
                            value={globalFilter ?? ''}
                            placeholder="Szukaj w tabeli"
                            keyboardType="default"
                            onChange={(value) => {
                                closePageSizeMenu()
                                table.setGlobalFilter(value)
                                table.setPageIndex(0)
                            }}
                        />
                    </View>
                    <View style={styles.pageSizeField}>
                        <Pressable
                            accessibilityRole="button"
                            disabled={isLoading}
                            accessibilityLabel="Liczba wierszy na stronę"
                            accessibilityValue={{ text: String(pageSize) }}
                            accessibilityState={{ expanded: pageSizeMenuOpen }}
                            onPress={() => pageSizeMenuStore.setState((open) => !open)}
                            style={[styles.pageSizeTrigger, topBarControlSize]}
                        >
                            <Text>{pageSize}</Text>
                            <Entypo name={pageSizeMenuOpen ? 'chevron-up' : 'chevron-down'} size={tokens.fontSize.md} />
                        </Pressable>
                    </View>
                </View>
                <View style={styles.results}>
                    <ScrollView
                        horizontal
                        alwaysBounceHorizontal={false}
                        style={styles.scroll}
                        contentContainerStyle={styles.scrollContent}
                    >
                        <View style={[styles.table, { minHeight: minTableHeight }]}>
                            <Show when={isLoading}>
                                <RateTableStatus title="Wczytuję kursy walut..." message="Chwilę to potrwa" inTable />
                            </Show>
                            <Show when={!isLoading}>
                                <View style={styles.columns}>
                                    <For
                                        items={table.getLeafHeaders()}
                                        render={(header, index) => {
                                            const { column } = header
                                            const heading = column.columnDef.header
                                            const label = typeof heading === 'string' ? heading : undefined
                                            const sortOrder = column.getIsSorted()
                                            const sortIcon = sortOrder === 'asc' ? 'chevron-up' : sortOrder === 'desc' ? 'chevron-down' : 'select-arrows'
                                            const sortDescription = sortOrder === 'asc' ? 'rosnąco' : sortOrder === 'desc' ? 'malejąco' : 'bez sortowania'
                                            const hasLabel = !header.isPlaceholder && label !== undefined
                                            return (
                                                <View
                                                    key={header.id}
                                                    style={[styles.column, index > 0 && styles.columnDivider]}
                                                >
                                                    <Pressable
                                                        accessibilityRole="button"
                                                        accessibilityLabel={label}
                                                        accessibilityValue={{ text: sortDescription }}
                                                        disabled={!hasLabel || !column.getCanSort()}
                                                        onPress={() => column.toggleSorting()}
                                                        style={[styles.cell, styles.headerCell, { height: cellHeight }]}
                                                    >
                                                        <Show when={hasLabel}>
                                                            <View style={styles.headerContent}>
                                                                <Text numberOfLines={1} style={[styles.cellText, styles.headerCellText]}>
                                                                    {label}
                                                                </Text>
                                                                <Entypo
                                                                    name={sortIcon}
                                                                    size={tokens.fontSize.md}
                                                                    color={tokens.color.placeholder.black}
                                                                />
                                                            </View>
                                                        </Show>
                                                    </Pressable>
                                                    <For
                                                        items={rows}
                                                        render={(row) => (
                                                            <View
                                                                key={row.id}
                                                                style={[styles.cell, styles.bodyCell, { height: cellHeight }]}
                                                            >
                                                                <Text numberOfLines={1} style={styles.cellText}>
                                                                    {String(row.getValue(column.id) ?? '')}
                                                                </Text>
                                                            </View>
                                                        )}
                                                    />
                                                </View>
                                            )
                                        }}
                                    />
                                </View>
                                <Show when={rows.length === 0}>
                                    <View style={[styles.cell, styles.bodyCell]}>
                                        <Text>Nie znaleziono rekordów.</Text>
                                    </View>
                                </Show>
                            </Show>
                        </View>
                    </ScrollView>
                    <View style={styles.footer}>
                        <Text accessibilityLiveRegion="polite">
                            Wiersze {firstRow}–{lastRow} z {rowCount}
                        </Text>
                        <View style={styles.pager}>
                            <Button
                                title="Wstecz"
                                renderIcon={(color) => (
                                    <Entypo name="chevron-left" size={tokens.fontSize.xl} color={color} />
                                )}
                                disabled={!table.getCanPreviousPage()}
                                onPress={() => table.previousPage()}
                            />
                            <Text>{pageCount > 0 ? pageIndex + 1 : 0} / {pageCount}</Text>
                            <Button
                                title="Dalej"
                                renderIcon={(color) => (
                                    <Entypo name="chevron-right" size={tokens.fontSize.xl} color={color} />
                                )}
                                disabled={!table.getCanNextPage()}
                                onPress={() => table.nextPage()}
                            />
                        </View>
                    </View>
                    <Show when={pageSizeMenuOpen}>
                        <View style={[StyleSheet.absoluteFill, styles.pageSizeOverlay]}>
                            <Pressable
                                accessibilityRole="button"
                                accessibilityLabel="Zamknij wybór liczby wierszy"
                                onPress={closePageSizeMenu}
                                style={StyleSheet.absoluteFill}
                            />
                            <ScrollView style={styles.pageSizeMenu} keyboardShouldPersistTaps="handled">
                                <For
                                    items={pageSizes}
                                    render={(size) => (
                                        <Pressable
                                            key={size}
                                            accessibilityRole="button"
                                            accessibilityState={{ selected: size === pageSize }}
                                            onPress={() => {
                                                table.setPagination({ pageIndex: 0, pageSize: size })
                                                closePageSizeMenu()
                                            }}
                                            style={[styles.pageSizeOption, size === pageSize && styles.headerCell]}
                                        >
                                            <Text>{size}</Text>
                                            <Show when={size === pageSize}>
                                                <Entypo name="check" size={tokens.fontSize.md} />
                                            </Show>
                                        </Pressable>
                                    )}
                                />
                            </ScrollView>
                        </View>
                    </Show>
                </View>
            </View>
        </View>
    )
}

const styles = StyleSheet.create({
    root: {
        alignSelf: 'center',
        width: tokens.width.xxl,
    },
    tableLayout: {
        gap: tokens.spacing.lg,
    },
    status: {
        minHeight: 80,
        padding: tokens.spacing.lg,
        alignItems: 'center',
        justifyContent: 'center',
        gap: tokens.spacing.sm,
        backgroundColor: tokens.color.placeholder.gray,
        borderColor: tokens.color.placeholder.black,
        borderWidth: tokens.borderWidth.md,
        borderRadius: tokens.radius.lg,
    },
    statusInTable: {
        width: tokens.width.full,
        flexGrow: 1,
        borderWidth: 0,
        borderRadius: 0,
    },
    statusTitle: {
        textAlign: 'center',
        fontWeight: tokens.weight.semibold,
    },
    statusMessage: {
        textAlign: 'center',
    },
    topBar: {
        flexDirection: 'row',
        alignItems: 'flex-end',
        gap: tokens.spacing.lg,
    },
    search: {
        flex: 1,
        minWidth: 0,
    },
    pageSizeField: {
        width: pageSizeFieldWidth,
        gap: tokens.spacing.sm,
    },
    pageSizeTrigger: {
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: tokens.spacing.lg,
        backgroundColor: tokens.color.placeholder.white,
        borderColor: tokens.color.placeholder.black,
        borderWidth: tokens.borderWidth.lg,
        borderRadius: tokens.radius.md,
    },
    results: {
        gap: tokens.spacing.lg,
    },
    pageSizeOverlay: {
        alignItems: 'flex-end',
        zIndex: 1,
    },
    pageSizeMenu: {
        width: pageSizeFieldWidth,
        flexGrow: 0,
        maxHeight: '100%',
        backgroundColor: tokens.color.placeholder.white,
        borderColor: tokens.color.placeholder.black,
        borderWidth: tokens.borderWidth.sm,
        borderRadius: tokens.radius.sm,
    },
    pageSizeOption: {
        minHeight: 44,
        flexDirection: 'row',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingHorizontal: tokens.spacing.lg,
    },
    footer: {
        flexDirection: 'row',
        flexWrap: 'wrap',
        alignItems: 'center',
        gap: tokens.spacing.md,
    },
    pager: {
        marginLeft: 'auto',
        flexDirection: 'row',
        alignItems: 'center',
        gap: tokens.spacing.md,
    },
    scroll: {
        flexGrow: 0,
    },
    scrollContent: {
        flexGrow: 1,
    },
    table: {
        flexGrow: 1,
        flexShrink: 0,
        overflow: 'hidden',
        borderWidth: tokens.borderWidth.md,
        borderColor: tokens.color.placeholder.black,
        borderRadius: tokens.radius.lg,
    },
    columns: {
        flexDirection: 'row',
    },
    column: {
        flexGrow: 1,
        flexShrink: 0,
    },
    columnDivider: {
        borderLeftWidth: tokens.borderWidth.sm,
        borderColor: tokens.color.placeholder.black,
    },
    headerCell: {
        backgroundColor: tokens.color.placeholder.gray,
    },
    headerContent: {
        flexDirection: 'row',
        alignItems: 'center',
        gap: tokens.spacing.sm,
    },
    headerCellText: {
        fontWeight: tokens.weight.bold,
    },
    bodyCell: {
        backgroundColor: tokens.color.placeholder.white,
        borderTopWidth: tokens.borderWidth.sm,
        borderColor: tokens.color.placeholder.black,
    },
    cell: {
        padding: tokens.spacing.md,
        alignItems: 'center',
        justifyContent: 'center',
    },
    cellText: {
        color: tokens.color.placeholder.black,
        fontSize: tokens.fontSize.md,
        lineHeight: cellLineHeight,
        textAlign: 'center',
    },
})
