// tags/stock-badge.marko
_shells({ c: "c;D%;<span class=badge><!> left</span>" });
var stock_badge_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span class=badge>${_text_mark($scope0_id, "a", input.stock, _write_guard($scope0_reason, 0), $scope0_reason, 0)} left</span>`);
	const $return = input.stock > 5 ? "plenty" : "few";
	_scope($scope0_id, {});
	return $return;
});

// tags/sale-badge.marko
_shells({ b: "b;Db%;<span class=badge>Sale, <!> left</span>" });
var sale_badge_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span class=badge>Sale, ${_text_mark($scope0_id, "a", input.stock, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)} left</span>`);
	const $return = "sale";
	_scope($scope0_id, {});
	return $return;
});

// template.marko
_shells({ a: "a;b1b D%c%;<!><!><a><!> at <!></a>" });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_sale__OR__input_stock = _unfilled_if($scope0_reason, 0), $uf__input_sale__OR__input_stock = _updates_from($scope0_reason, 0), $fg__input_sale = _filled_guard($scope0_reason, 1), $fg__input_stock = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const $inputsaleSaleBadgeStockBadge_scope = _peek_scope_id();
	let level = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.sale ? sale_badge_default : stock_badge_default, { stock: input.stock }, 1, 0, 0, 1, $scope0_reason, 0);
	_var($scope0_id, "b", $inputsaleSaleBadgeStockBadge_scope, "a0");
	_html(`<a${_attr("href", `/${$global$1.store.locale}/similar?level=${level}`, $scope0_id, "c", (2 | $uf__input_sale__OR__input_stock) << 1, 0)}>${_text_mark($scope0_id, "d", level, _write_guard($scope0_reason, 0), $scope0_reason, 0)} at ${_text_mark($scope0_id, "e", $global$1.store.name, 2, 4, 0)}</a>${_el_mark($scope0_id, "c")}`);
	_fill_global_subscribe("a1", $scope0_id, _client_guard($scope0_reason, 0));
	_fill_global_subscribe("a2", $scope0_id);
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_sale__OR__input_stock) << 1, 0) && _patch_write($scope0_id, "wk", level, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "a3", (($fg__input_sale ? " h" : "") + ($fg__input_stock ? " i" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		h: _write_if($scope0_reason, 2) && $ui__input_sale__OR__input_stock && input.sale,
		i: _write_if($scope0_reason, 1) && $ui__input_sale__OR__input_stock && input.stock,
		k: ($ui__input_sale__OR__input_stock || _unfilled_if()) && level
	}) || ($fg__input_sale && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xh", input.sale, !_server_guard($scope0_reason, 1)), $fg__input_stock && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xi", input.stock, !_server_guard($scope0_reason, 2)));
}, 1);
