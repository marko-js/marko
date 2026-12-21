// tags/wide.marko
_shells({ b: "b;D%;<main class=wide><!></main>" });
var wide_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main class=wide>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</main>");
	_scope($scope0_id, {});
});

// template.marko
const $setup = [[["Pb", "a4"]]];
_shells({
	a4: "a4;D ;<u> </u>",
	a0: "a0;b%;<!><!><!>",
	a: [$setup, ";b%b%;<!><!><!><!>"],
	a3: "a3;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_posts = _client_guard($scope0_reason, 2), $ui__input_wide = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_posts__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.wide ? wide_default : "main", {}, 2, _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_for_of(input.posts, (post) => {
			const $scope2_id = _scope_id();
			_html(`<b>${_text_mark($scope2_id, "a", post.title, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</b>`);
			_scope($scope2_id, {});
		}, "id", $scope1_id, "a", 1, 1, 1, 0, 0, "a3", $scope0_reason, 2);
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a1", $cg__input_posts);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_posts__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_posts && "a1");
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xf", input.posts) && _patch_subscribers($scope0_id, "a2", "f"), { f: input.posts })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_await($scope0_id, "b", input.later, (later) => {
		const $scope3_id = _scope_id();
		_html(`<u>${_text_mark($scope3_id, "a", later, _write_guard($scope0_reason, 3), $scope0_reason, 3)}</u>`);
		_scope($scope3_id, {});
	}, 1, 0, 1, $scope0_reason, 3);
	_scope($scope0_id, {
		f: _write_if($scope0_reason, 1) && ($ui__input_wide || _unfilled_if($scope0_reason, 2)) && input.posts,
		h: _write_if($scope0_reason, 2) && $input_posts__closures
	}) || _filled_guard($scope0_reason, 2) && $ui__input_wide && _patch_write($scope0_id, "xf", input.posts, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a2", "f");
}, 1);
