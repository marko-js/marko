// tags/custom-tag.marko
const $template = "<div><!></div>";
const $setup$1 = [[]];
_shells({ b: "b;D%;<div><!></div>" });
var custom_tag_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.item?.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a0: "a0;b%;Item <!>",
	a: [$setup, `;${((_w0) => `/${_w0}&`)("D%l")};${$template}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	let $item;
	forOf(input.list, (n) => $item = attrTags($item, { content: _content("a0", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`Item ${_text_mark($scope1_id, "a", n, 2, 4, 0)}`);
		_scope($scope1_id, {});
	}, $scope0_id, 0) }));
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	custom_tag_default({ item: $item });
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
