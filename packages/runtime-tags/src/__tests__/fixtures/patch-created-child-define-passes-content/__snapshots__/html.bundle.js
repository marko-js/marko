// tags/wrap.marko
const $template$1 = "<!><!><!>";
const $setup$1 = [[]];
_shells({ c: "c;b%;<!><!><!>" });
var wrap_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {});
});

// tags/child.marko
const $Body_content__walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $Body_content__template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($Body_content__template);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($Body_content__walks);
const $setup = [
	[],
	[],
	["a>a>", $setup$1]
];
_shells({
	b0: "b0,<em>static</em>",
	b: [$setup, `;${((_w0) => `b/${_w0}&b`)($Body_content__walks)};${((_w0) => `<!>${_w0}<!>`)($Body_content__template)}`]
});
var child_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const Body = { content: _content("b1", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_set_scope_reason(0);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		wrap_default({ content: _content("b0", () => {
			_scope_reason();
			_scope_id();
			_html("<em>static</em>");
		}, $scope1_id, 0) });
		_patch_child_end();
		_scope($scope1_id, { a: _existing_scope($childScope) });
	}, $scope0_id) };
	const $childScope2 = _peek_scope_id($scope0_id, "a", 1);
	Body.content({});
	_patch_child_end();
	_scope($scope0_id, { a: _existing_scope($childScope2) });
});

// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `b/${_w0}&b`)($walks)};${/*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template)}`]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id($scope1_id, "a", 0);
			child_default({});
			_patch_child_end();
			_scope($scope1_id, { a: _existing_scope($childScope) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a0"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
