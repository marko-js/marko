// default-colors.ts
const defaultColors = [
	"#1ABC9C",
	"#2ECC71",
	"#3498DB",
	"#9B59B6",
	"#34495E",
	"#16A085",
	"#27AE60",
	"#2980B9",
	"#8E44AD",
	"#2C3E50"
];

// tags/color-picker-header/index.marko
const $template$4 = "<div class=color-picker-header><p> </p></div>";
const $walks$4 = " E m";
const $setup$4 = [[]];
_shells({ "__tests__/tags/color-picker-header/index.marko": "__tests__/tags/color-picker-header/index.marko; E ;<div class=color-picker-header><p> </p></div>" });
var color_picker_header_default = _template("__tests__/tags/color-picker-header/index.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_color = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<div class=color-picker-header${_attr_style_items("", { "background-color": input.color }, $scope0_id, "#div/0", $scope0_reason, 0)}><p>${_text_mark($scope0_id, "#text/1", input.color, $wg__input_color, $scope0_reason, 0)}</p></div>${_el_mark($scope0_id, "#div/0", $wg__input_color)}`);
	_scope($scope0_id, {}, "__tests__/tags/color-picker-header/index.marko", 0);
});

// tags/color-picker-selection/index.marko
const $template$3 = "<button type=button class=color-picker-selection></button>";
const $walks$3 = " b";
const $setup$3 = [[]];
_shells({ "__tests__/tags/color-picker-selection/index.marko": "__tests__/tags/color-picker-selection/index.marko; ;<button type=button class=color-picker-selection></button>" });
var color_picker_selection_default = _template("__tests__/tags/color-picker-selection/index.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onSelect = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<button type=button class=color-picker-selection${_attr("aria-label", input.color, $scope0_id, "#button/0", $scope0_reason, 0)}${_attr_style_items("", { "background-color": input.color }, $scope0_id, "#button/0", $scope0_reason, 0)}></button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/tags/color-picker-selection/index.marko/effect/input_onSelect#0", 1, $fg__input_onSelect);
	_scope($scope0_id, { input_onSelect: input.onSelect }, "__tests__/tags/color-picker-selection/index.marko", 0, { input_onSelect: ["input.onSelect"] }) || $fg__input_onSelect && _patch_write($scope0_id, "PatchMarkedWrite:input_onSelect", input.onSelect, !_server_guard($scope0_reason, 1));
});

// tags/color-picker-footer/index.marko
const $template$2 = "<div class=color-picker-footer><div class=color-picker-selection-container><!><input aria-label=\"Hex value\" placeholder=\"Hex value\"></div></div>";
const $walks$2 = "E%b m";
function isHexColor(value) {
	return /^#[0-9a-f]{6}$/i.test(value);
}
const $setup$2 = [[], ["__tests__/tags/color-picker-footer/index.marko/effect#1"]];
_shells({
	"__tests__/tags/color-picker-footer/index.marko": "__tests__/tags/color-picker-footer/index.marko !__tests__/tags/color-picker-footer/index.marko/effect#1;E%b ;<div class=color-picker-footer><div class=color-picker-selection-container><!><input aria-label=\"Hex value\" placeholder=\"Hex value\"></div></div>",
	"__tests__/tags/color-picker-footer/index.marko/shell#2": [[
		[],
		[],
		["#childScope/0>", $setup$3]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b")};${$template$3}`]
});
var color_picker_footer_default = _template("__tests__/tags/color-picker-footer/index.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	_html("<div class=color-picker-footer><div class=color-picker-selection-container>");
	_for_of(input.colors, (color) => {
		const $scope1_id = _scope_id();
		_filled_guard($scope0_reason, 1) && _patch_write($scope1_id, "PatchMarkedWrite:color", color, !_server_guard($scope0_reason, 1));
		_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | ($scope0_page ? _updates_from($scope0_reason, 0) : 0) << 3);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		color_picker_selection_default({
			color,
			onSelect: _resume_scoped(function() {
				input.colorChange(color);
			}, "__tests__/tags/color-picker-footer/index.marko/fn/$onSelect#0", $scope1_id)
		});
		_patch_child_end();
		_scope($scope1_id, {
			color,
			_: _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/tags/color-picker-footer/index.marko", "9:6", { color: "9:10" });
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/color-picker-footer/index.marko/shell#2", $scope0_reason, 1);
	_html(`<input aria-label="Hex value" placeholder="Hex value">${_el_mark($scope0_id, "#input/1")}</div></div>`);
	_script($scope0_id, "__tests__/tags/color-picker-footer/index.marko/effect#1");
	_scope($scope0_id, { input_colorChange: input.colorChange }, "__tests__/tags/color-picker-footer/index.marko", 0, { input_colorChange: ["input.colorChange"] }) || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_colorChange", input.colorChange, !_server_guard($scope0_reason, 2));
});

// tags/color-picker/index.marko
const $template$1 = /*@__PURE__*/ ((_w0, _w1) => `<div class=color-picker>${_w0}${_w1}</div>`)($template$4, $template$2);
const $walks$1 = /*@__PURE__*/ ((_w0, _w1) => `D/${_w0}&/${_w1}&l`)($walks$4, $walks$2);
const $setup$1 = [
	[],
	[],
	["#childScope/0>", $setup$4],
	["#childScope/1>", $setup$2]
];
_shells({ "__tests__/tags/color-picker/index.marko": [$setup$1, `;${((_w0, _w1) => `D/${_w0}&/${_w1}&l`)($walks$4, $walks$2)};${((_w0, _w1) => `<div class=color-picker>${_w0}${_w1}</div>`)($template$4, $template$2)}`] });
var color_picker_default = _template("__tests__/tags/color-picker/index.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_colors = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const colors = input.colors || defaultColors;
	let selectedColor = colors[0];
	_html("<div class=color-picker>");
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	color_picker_header_default({ color: selectedColor });
	_patch_child_end();
	_set_scope_reason($uf__input_colors << 1 | $uf__input_colors << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/1", 1);
	color_picker_footer_default({
		colors,
		colorChange: _resume_scoped((_new_selectedColor) => selectedColor = _new_selectedColor, "__tests__/tags/color-picker/index.marko/fn/$colorChange#0", $scope0_id)
	});
	_patch_child_end();
	_html("</div>");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/color-picker/index.marko/fill/selectedColor#1", selectedColor);
	_scope($scope0_id, {
		"#childScope/0": _existing_scope($childScope),
		"#childScope/1": _existing_scope($childScope2)
	}, "__tests__/tags/color-picker/index.marko", 0);
	_resume_branch($scope0_id);
});

// template.marko
const $template = $template$1;
const $walks = /*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	color_picker_default({ colors: input.colors });
	_patch_child_end();
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
