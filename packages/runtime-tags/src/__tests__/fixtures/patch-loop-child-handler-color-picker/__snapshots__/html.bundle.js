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
const $template$3 = "<div class=color-picker-header><p> </p></div>";
const $walks$2 = " E m";
const $setup$4 = [[]];
_shells({ d: "d; E ;<div class=color-picker-header><p> </p></div>" });
var color_picker_header_default = _template("d", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_color = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<div class=color-picker-header${_attr_style_items("", { "background-color": input.color }, $scope0_id, "a", $scope0_reason, 0)}><p>${_text_mark($scope0_id, "b", input.color, $wg__input_color, $scope0_reason, 0)}</p></div>${_el_mark($scope0_id, "a", $wg__input_color)}`);
	_scope($scope0_id, {});
});

// tags/color-picker-selection/index.marko
const $template$2 = "<button type=button class=color-picker-selection></button>";
const $setup$3 = [[]];
_shells({ e: "e; ;<button type=button class=color-picker-selection></button>" });
var color_picker_selection_default = _template("e", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_onSelect = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<button type=button class=color-picker-selection${_attr("aria-label", input.color, $scope0_id, "a", $scope0_reason, 0)}${_attr_style_items("", { "background-color": input.color }, $scope0_id, "a", $scope0_reason, 0)}></button>${_el_mark($scope0_id, "a")}`);
	_script($scope0_id, "e0", 1, $fg__input_onSelect);
	_scope($scope0_id, { e: input.onSelect }) || $fg__input_onSelect && _patch_write($scope0_id, "xe", input.onSelect, !_server_guard($scope0_reason, 1));
});

// tags/color-picker-footer/index.marko
const $template$1 = "<div class=color-picker-footer><div class=color-picker-selection-container><!><input aria-label=\"Hex value\" placeholder=\"Hex value\"></div></div>";
const $walks$1 = "E%b m";
const $setup$2 = [[], ["c2"]];
_shells({
	c: "c !c2;E%b ;<div class=color-picker-footer><div class=color-picker-selection-container><!><input aria-label=\"Hex value\" placeholder=\"Hex value\"></div></div>",
	c1: [[
		[],
		[],
		["a>", $setup$3]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)(" b")};${$template$2}`]
});
var color_picker_footer_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	_html("<div class=color-picker-footer><div class=color-picker-selection-container>");
	_for_of(input.colors, (color) => {
		const $scope1_id = _scope_id();
		_filled_guard($scope0_reason, 1) && _patch_write($scope1_id, "xc", color, !_server_guard($scope0_reason, 1));
		_set_scope_reason(_updates_from($scope0_reason, 1) << 1 | ($scope0_page ? _updates_from($scope0_reason, 0) : 0) << 3);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		color_picker_selection_default({
			color,
			onSelect: _resume_scoped(function() {
				input.colorChange(color);
			}, "c0", $scope1_id)
		});
		_patch_child_end();
		_scope($scope1_id, {
			c: color,
			_: _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		});
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "c1", $scope0_reason, 1);
	_html(`<input aria-label="Hex value" placeholder="Hex value">${_el_mark($scope0_id, "b")}</div></div>`);
	_script($scope0_id, "c2");
	_scope($scope0_id, { f: input.colorChange }) || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.colorChange, !_server_guard($scope0_reason, 2));
});

// tags/color-picker/index.marko
const $template = /*@__PURE__*/ ((_w0, _w1) => `<div class=color-picker>${_w0}${_w1}</div>`)($template$3, $template$1);
const $walks = /*@__PURE__*/ ((_w0, _w1) => `D/${_w0}&/${_w1}&l`)($walks$2, $walks$1);
const $setup$1 = [
	[],
	[],
	["a>", $setup$4],
	["b>", $setup$2]
];
_shells({ b: [$setup$1, `;${((_w0, _w1) => `D/${_w0}&/${_w1}&l`)($walks$2, $walks$1)};${((_w0, _w1) => `<div class=color-picker>${_w0}${_w1}</div>`)($template$3, $template$1)}`] });
var color_picker_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_colors = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const colors = input.colors || defaultColors;
	let selectedColor = colors[0];
	_html("<div class=color-picker>");
	_set_scope_reason(2);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	color_picker_header_default({ color: selectedColor });
	_patch_child_end();
	_set_scope_reason($uf__input_colors << 1 | $uf__input_colors << 3);
	const $childScope2 = _peek_scope_id($scope0_id, "b", 1);
	color_picker_footer_default({
		colors,
		colorChange: _resume_scoped((_new_selectedColor) => selectedColor = _new_selectedColor, "b0", $scope0_id)
	});
	_patch_child_end();
	_html("</div>");
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b1", selectedColor);
	_scope($scope0_id, {
		a: _existing_scope($childScope),
		b: _existing_scope($childScope2)
	});
	_resume_branch($scope0_id);
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `/${_w0}&`)($walks)};${$template}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	color_picker_default({ colors: input.colors });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
