// tags/box.marko
const $template = "<!><!><!>";
const $setup$1 = [[]];
_shells({ b: "b;b%;<!><!><!>" });
var box_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_as__OR__rest = _unfilled_if($scope0_reason, 0), $fg__input_as = _filled_guard($scope0_reason, 1), $fg__rest = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const { as, ...rest } = input;
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : as || "section", rest, 1, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "b0", (($fg__input_as ? " d" : "") + ($fg__rest ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 2) && $ui__input_as__OR__rest && as,
		e: _write_if($scope0_reason, 1) && $ui__input_as__OR__rest && rest
	}) || ($fg__input_as && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xd", as, !_server_guard($scope0_reason, 1)), $fg__rest && _unfilled_if($scope0_reason, 1) && _patch_write($scope0_id, "xe", rest, !_server_guard($scope0_reason, 2)));
});

// template.marko
const $setup = [
	[],
	[],
	["b>", $setup$1]
];
_shells({
	a2: "a2",
	a0: "a0",
	a: [$setup, `;${((_w0) => `b%b/${_w0}&b`)("b%c")};${((_w0) => `<!><!>${_w0}<!>`)($template)}`],
	a6: "a6;D ;<p> </p>",
	a7: "a7;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_posts = _client_guard($scope0_reason, 4), $wg__input_posts = _write_guard($scope0_reason, 4), $ui__input_as__OR__input_posts_length = _unfilled_if($scope0_reason, 1), $ui__input_as__OR__input_title = _unfilled_if($scope0_reason, 2), $fg__input_as = _filled_guard($scope0_reason, 5), $fg__input_posts_length = _filled_guard($scope0_reason, 6), $wi__input_posts = _write_if($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_posts__closures = /* @__PURE__ */ new Set();
	const Posts = { content: _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_for_of(input.posts, (post) => {
			const $scope3_id = _scope_id();
			_html(`<p>${_text_mark($scope3_id, "a", post.title, $wg__input_posts, $scope0_reason, 4)}</p>`);
			_scope($scope3_id, {});
		}, "id", $scope1_id, "a", 1, 1, 1, 0, 0, "a6", $scope0_reason, 4);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "a1", $cg__input_posts);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_posts__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id) }), $cg__input_posts && "a1");
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xe", input.posts) && _patch_subscribers($scope0_id, "a5", "e"), { e: input.posts })]) };
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.as || "div", { content: input.posts.length > 1 && Posts }, 1, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_set_scope_reason(_updates_from($scope0_reason, 2) << 1 | _updates_from($scope0_reason, 5) << 3 | _updates_from($scope0_reason, 7) << 5);
	const $childScope = _peek_scope_id($scope0_id, "b", 1);
	box_default({
		as: input.as,
		class: input.title,
		content: _content_resume("a2", () => {
			_scope_reason();
			const $scope2_id = _scope_id();
			_for_of(input.posts, (post) => {
				const $scope4_id = _scope_id();
				_html(`<b>${_text_mark($scope4_id, "a", post.title, $wg__input_posts, $scope0_reason, 4)}</b>`);
				_scope($scope4_id, {});
			}, "id", $scope2_id, "a", 1, 1, 1, 0, 0, "a7", $scope0_reason, 4);
			_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope2_id, "a3", $cg__input_posts);
			_subscribe(_unfilled_if($scope0_reason, 4) && $input_posts__closures, _scope($scope2_id, {
				_: _write_if($scope0_reason, 3) && _scope_with_id($scope0_id),
				Ck: $wi__input_posts && 1
			}), $cg__input_posts && "a3");
		}, $scope0_id, ($scope2) => [$scope2 && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xe", input.posts) && _patch_subscribers($scope0_id, "a5", "e"), { e: input.posts })])
	});
	_patch_child_end();
	$ui__input_as__OR__input_posts_length && _patch_write($scope0_id, "wi", Posts, 1);
	_patch_render($scope0_id, "a4", (($fg__input_as ? " f" : "") + ($fg__input_posts_length ? " g" : "")).slice(1), $scope0_reason, 1);
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && ($ui__input_as__OR__input_title || _unfilled_if($scope0_reason, 4)) && input.posts,
		f: _write_if($scope0_reason, 6) && $ui__input_as__OR__input_posts_length && input.as,
		g: _write_if($scope0_reason, 5) && $ui__input_as__OR__input_posts_length && input.posts?.length,
		i: $ui__input_as__OR__input_posts_length && Posts,
		k: $wi__input_posts && $input_posts__closures,
		b: _existing_scope($childScope)
	}) || (_filled_guard($scope0_reason, 4) && $ui__input_as__OR__input_title && _patch_write($scope0_id, "xe", input.posts, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a5", "e"), $fg__input_as && _unfilled_if($scope0_reason, 6) && _patch_write($scope0_id, "xf", input.as, !_server_guard($scope0_reason, 5)), $fg__input_posts_length && _unfilled_if($scope0_reason, 5) && _patch_write($scope0_id, "xg", input.posts?.length, !_server_guard($scope0_reason, 6)));
}, 1);
