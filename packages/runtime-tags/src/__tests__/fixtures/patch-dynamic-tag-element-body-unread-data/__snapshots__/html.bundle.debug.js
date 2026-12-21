// tags/box.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({ "__tests__/tags/box.marko": "__tests__/tags/box.marko;b%;<!><!><!>" });
var box_default = _template("__tests__/tags/box.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.as || "div", input, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/tags/box.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&b`)("b%c")};${((_w0) => `<!>${_w0}<!>`)($template$1)}`],
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_posts = _client_guard($scope0_reason, 2), $ui__input_title = _unfilled_if($scope0_reason, 1), $ui__input_posts = _unfilled_if($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $input_posts__closures = new Set();
	_set_scope_reason(_updates_from($scope0_reason, 1) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	box_default({
		class: input.title,
		content: _content("__tests__/template.marko/content#0", () => {
			const $scope1_reason = _scope_reason();
			const $scope1_id = _scope_id();
			_for_of(input.posts, (post) => {
				const $scope2_id = _scope_id();
				_html(`<b>${_text_mark($scope2_id, "#text/0", post.title, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</b>`);
				_scope($scope2_id, {}, "__tests__/template.marko", "2:4");
			}, "id", $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 2);
			$cg__input_posts && _patch_render($scope1_id, "__tests__/template.marko/subscribe/input_posts#1");
			_subscribe(_unfilled_if($scope0_reason, 2) && $input_posts__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), $cg__input_posts && "__tests__/template.marko/subscribe/input_posts#1");
		}, $scope0_id, 0)
	});
	_patch_child_end();
	_scope($scope0_id, {
		input_posts: _write_if($scope0_reason, 1) && ($ui__input_title || $ui__input_posts) && input.posts,
		"ClosureScopes:input_posts/5": _write_if($scope0_reason, 2) && ($ui__input_posts || $ui__input_title) && $input_posts__closures,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, { input_posts: ["input.posts"] }) || _filled_guard($scope0_reason, 2) && $ui__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_posts", input.posts, !_server_guard($scope0_reason, 2)) && _client_guard($scope0_reason, 1) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_posts#2", "input_posts");
}, 1);
