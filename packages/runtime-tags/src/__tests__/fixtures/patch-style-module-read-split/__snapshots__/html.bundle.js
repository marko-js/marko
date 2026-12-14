// theme.ts
const base = "display:block";
const card = {
	"background-image": "url(\"/tile.svg?size=2&tone=light\")",
	padding: "4px"
};

// template.marko
_shells({
	a: `a; b ;${(() => `<div style="${_attr_style_text(base)}"></div><ul></ul>`)()}`,
	a0: `a0; D ;${/*@__PURE__*/ (() => `<li style="${_attr_style_text(card)};margin:4px"> </li>`)()}`
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_rows = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_html(`<div${_attr_style_items([base], { color: input.color }, $scope0_id, "a", $scope0_reason, 0)}></div>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}<ul>`);
	_for_of(input.rows, (row) => {
		const $scope1_id = _scope_id();
		_html(`<li${_attr_style_items([card, "margin:4px"], { width: row.width }, $scope1_id, "a", $scope0_reason, 1)}>${_text_mark($scope1_id, "b", row.label, $wg__input_rows, $scope0_reason, 1)}</li>${_el_mark($scope1_id, "a", $wg__input_rows)}`);
		_scope($scope1_id, {});
	}, "id", $scope0_id, "b", 1, 1, 1, 0, 0, "a0", $scope0_reason, 1);
	_html(`</ul>${_el_mark($scope0_id, "b")}`);
	_scope($scope0_id, {});
}, 1);
