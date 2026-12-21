// tags/box.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({ "__tests__/tags/box.marko": "__tests__/tags/box.marko;b%;<!><!><!>" });
var box_default = _template("__tests__/tags/box.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_as__OR__rest = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 1), $fg__rest = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const { as, ...rest } = input;
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : as || "section", rest, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/tags/box.marko/setup/as+rest#0", (($fg__input_as ? " as" : "") + ($fg__rest ? " rest" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		as: _write_if($scope0_reason, 2) && $ui__input_as__OR__rest && as,
		rest: _write_if($scope0_reason, 1) && $ui__input_as__OR__rest && rest
	}, "__tests__/tags/box.marko", 0, {
		as: "1:10",
		rest: "1:17"
	}) || ($fg__input_as && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:as", as, !_server_guard($scope0_reason, 1)), $fg__rest && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:rest", rest, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/1>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#2": "__tests__/template.marko/content#2",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b%b/${_w0}&b`)("b%c")};${((_w0) => `<!><!>${_w0}<!>`)($template$1)}`],
	"__tests__/template.marko/shell#6": "__tests__/template.marko/shell#6;D ;<p> </p>",
	"__tests__/template.marko/shell#7": "__tests__/template.marko/shell#7;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_posts = _client_guard($scope0_reason, 4), $wg__input_posts = _write_guard($scope0_reason, 4), $ui__input_as__OR__input_posts_length = _unfilled_if($scope0_reason, 1), $ui__input_as__OR__input_title = _unfilled_if($scope0_reason, 2), $fg__input_as = _filled_guard($scope0_reason, 5), $fg__input_posts_length = _filled_guard($scope0_reason, 6), $wi__input_posts = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_posts__closures = new Set();
	const Posts = { content: _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_for_of(input.posts, (post) => {
			const $scope3_id = _scope_id();
			_html(`<p>${_text_mark($scope3_id, "#text/0", post.title, $wg__input_posts, $scope0_reason, 4)}</p>`);
			_scope($scope3_id, {}, "__tests__/template.marko", "2:4");
		}, "id", $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#6", $scope0_reason, 4);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_posts#1", $cg__input_posts);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_posts__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "1:2"), $cg__input_posts && "__tests__/template.marko/subscribe/input_posts#1");
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_posts", input.posts) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_posts#5", "input_posts"), { input_posts: input.posts })]) };
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.as || "div", { content: input.posts.length > 1 && Posts }, 1, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 5) << 3 | _updates_from($scope0_reason, 7) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 1);
	box_default({
		as: input.as,
		class: input.title,
		content: _content_resume("__tests__/template.marko/content#2", () => {
			const $scope2_reason = _scope_reason();
			const $scope2_id = _scope_id();
			_for_of(input.posts, (post) => {
				const $scope4_id = _scope_id();
				_html(`<b>${_text_mark($scope4_id, "#text/0", post.title, $wg__input_posts, $scope0_reason, 4)}</b>`);
				_scope($scope4_id, {}, "__tests__/template.marko", "6:4");
			}, "id", $scope2_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#7", $scope0_reason, 4);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "__tests__/template.marko/subscribe/input_posts#3", $cg__input_posts);
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_posts__closures, _scope($scope2_id, {
				_: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id),
				"ClosureSignalIndex:input_posts/10": $wi__input_posts && 1
			}, "__tests__/template.marko", "5:2"), $cg__input_posts && "__tests__/template.marko/subscribe/input_posts#3");
		}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_posts", input.posts) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_posts#5", "input_posts"), { input_posts: input.posts })])
	});
	_patch_child_end();
	$ui__input_as__OR__input_posts_length && _patch_write($scope0_id, "PatchWrite:Posts", Posts, 1);
	_patch_render($scope0_id, "__tests__/template.marko/setup/input_as+input_posts_length+Posts#4", (($fg__input_as ? " input_as" : "") + ($fg__input_posts_length ? " input_posts_length" : "")).slice(1), $scope0_reason, 1);
	_scope($scope0_id, {
		input_posts: _write_if($scope0_reason, 2) && ($ui__input_as__OR__input_title || _unfilled_if($scope0_reason, 4)) && input.posts,
		input_as: _write_if($scope0_reason, 6) && $ui__input_as__OR__input_posts_length && input.as,
		input_posts_length: _write_if($scope0_reason, 5) && $ui__input_as__OR__input_posts_length && input.posts?.length,
		Posts: $ui__input_as__OR__input_posts_length && Posts,
		"ClosureScopes:input_posts/10": $wi__input_posts && $input_posts__closures,
		"#childScope/1": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_posts: ["input.posts"],
		input_as: ["input.as"],
		input_posts_length: ["input.posts.length"],
		Posts: "1:9"
	}) || (_filled_guard($scope0_reason, 4) && $ui__input_as__OR__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_posts", input.posts, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_posts#5", "input_posts"), $fg__input_as && _unfilled_if($scope0_reason, 6) && _patch_write($scope0_id, "PatchMarkedWrite:input_as", input.as, !_server_guard($scope0_reason, 5)), $fg__input_posts_length && _unfilled_if($scope0_reason, 5) && _patch_write($scope0_id, "PatchMarkedWrite:input_posts_length", input.posts?.length, !_server_guard($scope0_reason, 6)));
}, 1);
