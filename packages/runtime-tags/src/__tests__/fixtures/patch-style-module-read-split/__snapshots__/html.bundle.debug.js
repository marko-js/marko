// theme.ts
const base = "display:block";
const card = {
	"background-image": "url(\"/tile.svg?size=2&tone=light\")",
	padding: "4px"
};

// template.marko
const $template = /*@__PURE__*/ (() => `<div style="${_attr_style_text(base)}"></div><ul></ul>`)();
const $walks = " b b";
const $setup = [[]];
_shells({
	"__tests__/template.marko": `__tests__/template.marko; b ;${(() => `<div style="${_attr_style_text(base)}"></div><ul></ul>`)()}`,
	"__tests__/template.marko_1*shell": `__tests__/template.marko_1*shell; D ;${/*@__PURE__*/ (() => `<li style="${_attr_style_text(card)};margin:4px"> </li>`)()}`
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_rows = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<div${_attr_style_items([base], { color: input.color }, $scope0_id, "#div/0", $scope0_reason, 0)}></div>${_el_mark($scope0_id, "#div/0", _write_guard($scope0_reason, 0))}<ul>`);
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		_html(`<li${_attr_style_items([card, "margin:4px"], { width: row.width }, $scope1_id, "#li/0", $scope0_reason, 1)}>${_text_mark($scope1_id, "#text/1", row.label, $wg__input_rows, $scope0_reason, 1)}</li>${_el_mark($scope1_id, "#li/0", $wg__input_rows)}`);
		_scope($scope1_id, {}, "__tests__/template.marko", "4:4");
	}, "id", $scope0_id, "#ul/1", 1, 1, 1, 0, 0, "__tests__/template.marko_1*shell", $scope0_reason, 1);
	_html(`</ul>${_el_mark($scope0_id, "#ul/1")}`);
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
