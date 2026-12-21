// tags/stock-badge.marko
const $template$2 = "<span class=badge><!> left</span>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/stock-badge.marko": "^__tests__/tags/stock-badge.marko;D%;<span class=badge><!> left</span>" });
var stock_badge_default = _template("__tests__/tags/stock-badge.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span class=badge>${_text_mark($scope0_id, "#text/0", input.stock, _write_guard($scope0_reason, 0), $scope0_reason, 0)} left</span>`);
	const $return = input.stock > 5 ? "plenty" : "few";
	_scope($scope0_id, {}, "__tests__/tags/stock-badge.marko", 0);
	return $return;
});

// tags/sale-badge.marko
const $template$1 = "<span class=badge>Sale, <!> left</span>";
const $walks$1 = "Db%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/sale-badge.marko": "^__tests__/tags/sale-badge.marko;Db%;<span class=badge>Sale, <!> left</span>" });
var sale_badge_default = _template("__tests__/tags/sale-badge.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<span class=badge>Sale, ${_text_mark($scope0_id, "#text/0", input.stock, _write_guard($scope0_reason, 0) * 2, $scope0_reason, 0)} left</span>`);
	const $return = "sale";
	_scope($scope0_id, {}, "__tests__/tags/sale-badge.marko", 0);
	return $return;
});

// template.marko
const $template = "<!><!><a><!> at <!></a>";
const $walks = "b1b D%c%l";
const $setup = [[]];
_shells({ "__tests__/template.marko": "__tests__/template.marko;b1b D%c%;<!><!><a><!> at <!></a>" });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_sale__OR__input_stock = _unfilled_if($scope0_reason, 0), $uf__input_sale__OR__input_stock = _updates_from($scope0_reason, 0), $fg__input_sale = _filled_guard($scope0_reason, 1), $fg__input_stock = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const $inputsaleSaleBadgeStockBadge_scope = _peek_scope_id();
	let level = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.sale ? sale_badge_default : stock_badge_default, { stock: input.stock }, 1, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/1", $inputsaleSaleBadgeStockBadge_scope, "__tests__/template.marko/var/level#0");
	_html(`<a${_attr("href", `/${$global$1.store.locale}/similar?level=${level}`, $scope0_id, "#a/2", (2 | $uf__input_sale__OR__input_stock) << 1, 0)}>${_text_mark($scope0_id, "#text/3", level, _write_guard($scope0_reason, 0), $scope0_reason, 0)} at ${_text_mark($scope0_id, "#text/4", $global$1.store.name, 2, 4, 0)}</a>${_el_mark($scope0_id, "#a/2")}`);
	_fill_global_subscribe("__tests__/template.marko/global/$global_store#1", $scope0_id, _client_guard($scope0_reason, 0));
	_fill_global_subscribe("__tests__/template.marko/global/$global_store#2", $scope0_id);
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_sale__OR__input_stock) << 1, 0) && _patch_write($scope0_id, "PatchWrite:level", level, 1);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_sale+input_stock#3", (($fg__input_sale ? " input_sale" : "") + ($fg__input_stock ? " input_stock" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_sale: _write_if($scope0_reason, 2) && $ui__input_sale__OR__input_stock && input.sale,
		input_stock: _write_if($scope0_reason, 1) && $ui__input_sale__OR__input_stock && input.stock,
		level: ($ui__input_sale__OR__input_stock || _unfilled_if()) && level
	}, "__tests__/template.marko", 0, {
		input_sale: ["input.sale"],
		input_stock: ["input.stock"],
		level: "3:41"
	}) || ($fg__input_sale && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_sale", input.sale, !_server_guard($scope0_reason, 1)), $fg__input_stock && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_stock", input.stock, !_server_guard($scope0_reason, 2)));
}, 1);
