// tags/box.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({ b: "b;b%;<!><!><!>" });
var box_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.as || "div", input, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["a>", $setup$1]
];
_shells({
	a0: "a0;b%;<!><!><!>",
	a: [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template)}`],
	a3: "a3;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_posts = _client_guard($scope0_reason, 2), $ui__input_title = _unfilled_if($scope0_reason, 1), $ui__input_posts = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_posts__closures = /* @__PURE__ */ new Set();
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	box_default({
		class: input.title,
		content: _content("a0", () => {
			_scope_reason();
			const $scope1_id = _scope_id();
			_for_of(input.posts, (post) => {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "a", post.title, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</b>`);
				_scope($scope2_id, {});
			}, "id", $scope1_id, "a", 1, 1, 1, 0, 0, "a3", $scope0_reason, 2);
			$cg__input_posts && _patch_render($scope1_id, "a1");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_posts__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_posts && "a1");
		}, $scope0_id, 0)
	});
	_patch_child_end();
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 1) && ($ui__input_title || $ui__input_posts) && input.posts,
		f: _write_if($scope0_reason, 2) && ($ui__input_posts || $ui__input_title) && $input_posts__closures,
		a: _existing_scope($childScope)
	}) || _filled_guard($scope0_reason, 2) && $ui__input_title && _patch_write($scope0_id, "xe", input.posts, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "a2", "e");
}, 1);
