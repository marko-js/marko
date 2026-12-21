// tags/wide.marko
const $template$1 = "<main class=wide><!></main>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/wide.marko": "__tests__/tags/wide.marko;D%;<main class=wide><!></main>" });
var wide_default = _template("__tests__/tags/wide.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main class=wide>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</main>");
	_scope($scope0_id, {}, "__tests__/tags/wide.marko", 0);
});

// template.marko
const $template = "<!><!><!><!>";
const $walks = "b%b%c";
const $setup = [[["PatchAwaitBody:#text/1", "__tests__/template.marko/shell#4"]]];
_shells({
	"__tests__/template.marko/shell#4": "__tests__/template.marko/shell#4;D ;<u> </u>",
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0;b%;<!><!><!>",
	"__tests__/template.marko": [$setup, ";b%b%;<!><!><!><!>"],
	"__tests__/template.marko/shell#3": "__tests__/template.marko/shell#3;D ;<b> </b>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_posts = _client_guard($scope0_reason, 2), $ui__input_wide = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_posts__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.wide ? wide_default : "main", {}, 2, _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_for_of(input.posts, (post) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "#text/0", post.title, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</b>`);
			_scope($scope2_id, {}, "__tests__/template.marko", "3:4");
		}, "id", $scope1_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/template.marko/shell#3", $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_posts#1", $cg__input_posts);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_posts__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4"), $cg__input_posts && "__tests__/template.marko/subscribe/input_posts#1");
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_posts", input.posts) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_posts#2", "input_posts"), { input_posts: input.posts })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_await($scope0_id, "#text/1", input.later, (later) => {
		const $scope3_id = _scope_id();
		_html(`<u>${_text_mark($scope3_id, "#text/0", later, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</u>`);
		_scope($scope3_id, {}, "__tests__/template.marko", "5:2");
	}, 1, 0, 1, $scope0_reason, 3);
	_scope($scope0_id, {
		input_posts: _write_if($scope0_reason, 1) && ($ui__input_wide || _unfilled_if($scope0_reason, 2)) && input.posts,
		"ClosureScopes:input_posts/7": _write_if($scope0_reason, 2) && $input_posts__closures
	}, "__tests__/template.marko", 0, { input_posts: ["input.posts"] }) || _filled_guard($scope0_reason, 2) && $ui__input_wide && _patch_write($scope0_id, "PatchMarkedWrite:input_posts", input.posts, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_posts#2", "input_posts");
}, 1);
