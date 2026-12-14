// tags/wrap.marko
const $template$2 = "<div><!></div>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/wrap.marko": "__tests__/tags/wrap.marko;D%;<div><!></div>" });
var wrap_default = _template("__tests__/tags/wrap.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/wrap.marko", 0);
});

// tags/panel.marko
const $template$1 = $template$2;
const $walks$1 = /*@__PURE__*/ ((_w0) => `/${_w0}&`)("D%l");
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/tags/panel.marko_1*content": "__tests__/tags/panel.marko_1*content;D ;<em> </em>",
	"__tests__/tags/panel.marko": [$setup$1, `;${((_w0) => `/${_w0}&`)("D%l")};${$template$2}`]
});
var panel_default = _template("__tests__/tags/panel.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_unit = _client_guard($scope0_reason, 0), $ui__input_unit = _unfilled_if($scope0_reason, 0), $uf__input_unit = _updates_from($scope0_reason, 0), $wi__input_unit = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_unit__closures = new Set();
	const $global$1 = $global();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	wrap_default({ content: _content("__tests__/tags/panel.marko_1*content", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id(), $scope1_page = _page_render();
		_html(`<em>${_text_mark($scope1_id, "#text/0", $global$1.brand + input.unit, 1, (2 | $uf__input_unit) << 1, 0)}</em>`);
		_fill_global_subscribe("__tests__/tags/panel.marko_1_input_unit#0:3_$global_brand#0:6", $scope1_id, $cg__input_unit);
		$cg__input_unit && _patch_render($scope1_id, "__tests__/tags/panel.marko_1_input_unit#0:3/subscribe");
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_unit__closures, _scope($scope1_id, { _: ($scope1_page && _unfilled_if() || $wi__input_unit) && _scope_with_id($scope0_id) }, "__tests__/tags/panel.marko", "1:2"), $cg__input_unit && "__tests__/tags/panel.marko_1_input_unit#0:3/subscribe");
	}, $scope0_id, 0) });
	_patch_child_end();
	_filled_guard($scope0_reason, 0) && _unfilled_if((2 | $uf__input_unit) << 1, 0) && _patch_write($scope0_id, "PatchWrite:input_unit", input.unit, 1);
	_scope($scope0_id, {
		input_unit: ($ui__input_unit || _unfilled_if()) && input.unit,
		"ClosureScopes:input_unit/4": $wi__input_unit && $ui__input_unit && $input_unit__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/tags/panel.marko", 0, { input_unit: ["input.unit"] });
});

// template.marko
const $template = "<!><!><button class=toggle>toggle</button>";
const $walks = "b%b b";
const $setup = [[], ["__tests__/template.marko_0"]];
_shells({ "__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko_0;b%b ;<!><!><button class=toggle>toggle</button>" });
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let open = true;
	_if(() => {
		if (open) {
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			_patch_child(0, "#childScope/0");
			panel_default({ unit: "km" });
			_patch_child_end();
			_scope($scope1_id, {}, "__tests__/template.marko", "2:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, 1, 0, 0, 1);
	_html(`<button class=toggle>toggle</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_open#2/fill", open);
	_scope($scope0_id, { open }, "__tests__/template.marko", 0, { open: "1:6" });
}, 1);
