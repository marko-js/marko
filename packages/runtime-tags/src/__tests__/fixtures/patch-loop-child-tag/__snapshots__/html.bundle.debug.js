// tags/row.marko
const $template$1 = "<li><!><!></li>";
const $walks$1 = "D%b%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/row.marko": "__tests__/tags/row.marko;D%b%;<li><!><!></li>" });
var row_default = _template("__tests__/tags/row.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<li>${_text_mark($scope0_id, "#text/0", input.item.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)}${_text_mark($scope0_id, "#text/1", input.item.hot ? " 🔥" : "", _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</li>`);
	_scope($scope0_id, {}, "__tests__/tags/row.marko", 0);
});

// template.marko
const $template = "<ul></ul><button> </button>";
const $walks = " b D l";
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0; b D ;<ul></ul><button> </button>",
	"__tests__/template.marko/shell#2": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks$1)};${$template$1}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_items = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<ul>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_set_scope_reason($uf__input_items << 1 | $uf__input_items << 3);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		row_default({ item });
		_patch_child_end();
		_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "3:4");
	}, (item) => item.id, $scope0_id, "#ul/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#2", $scope0_reason, 0);
	_html(`</ul>${_el_mark($scope0_id, "#ul/0")}<button>${_text_mark($scope0_id, "#text/2", count)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_patch_let($scope0_id, "__tests__/template.marko/fill/count#1", count);
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
