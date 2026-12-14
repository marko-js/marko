// tags/row.marko
const $template = "<li><!><!></li>";
const $walks = "D%b%l";
const $setup = [[]];
_shells({ b: "b;D%b%;<li><!><!></li>" });
var row_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<li>${_text_mark($scope0_id, "a", input.item.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)}${_text_mark($scope0_id, "b", input.item.hot ? " 🔥" : "", _write_guard($scope0_reason, 1) * 2, $scope0_reason, 1)}</li>`);
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a: "a !a1; b D ;<ul></ul><button> </button>",
	a0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)($walks)};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $uf__input_items = _updates_from($scope0_reason, 0);
	const $scope0_id = _scope_id();
	let count = 0;
	_html("<ul>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_set_scope_reason($uf__input_items << 1 | $uf__input_items << 3);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		row_default({ item });
		_patch_child_end();
		_scope($scope1_id, { a: _existing_scope($childScope) });
	}, (item) => item.id, $scope0_id, "a", 1, 1, 1, 0, 0, "a0", $scope0_reason, 0);
	_html(`</ul>${_el_mark($scope0_id, "a")}<button>${_text_mark($scope0_id, "c", count)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_patch_let($scope0_id, "a2", count);
	_scope($scope0_id, { g: count });
}, 1);
