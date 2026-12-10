// tags/list.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({
	b: "b;b%;<!><!><!>",
	b1: "b1;D ;<i> </i>"
});
var list_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_item = _write_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_for_of(input.item, (it) => {
		const $scope1_id = _scope_id(), $fg__input_item = _filled_guard($scope0_reason, 0);
		$fg__input_item && _patch_write($scope1_id, "xd", it?.label, !_server_guard($scope0_reason, 0));
		_html(`<i>${_text_mark($scope1_id, "a", it.label, $wg__input_item, $scope0_reason, 0)}</i>`);
		_script($scope1_id, "b0", $wg__input_item, $fg__input_item);
		_scope($scope1_id, { d: it?.label });
	}, 0, $scope0_id, "a", 1, 1, 1, 0, 0, "b1", $scope0_reason, 0);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	let $item;
	forOf(input.items, (x) => $item = attrTags($item, { label: x.name }));
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	list_default({ item: $item });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
