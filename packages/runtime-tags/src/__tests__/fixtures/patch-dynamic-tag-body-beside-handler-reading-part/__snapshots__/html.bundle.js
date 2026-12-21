// tags/wide.marko
_shells({ c: "c;D%;<main class=wide><!></main>" });
var wide_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main class=wide>");
	_dynamic_tag($scope0_id, "a", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</main>");
	_scope($scope0_id, {});
});

// tags/badge.marko
const $setup = [[]];
_shells({ b: "b;D ;<i> </i>" });
var badge_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "a", input.user.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a2: [[
		[],
		[],
		["a>", $setup],
		["b>", $setup],
		["c>", $setup],
		["d>", $setup]
	]],
	a: "a !a1;b%b D ;<!><!><button> </button>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_user = _client_guard($scope0_reason, 2), $cg__input_owner = _client_guard($scope0_reason, 3), $cg__input_editor = _client_guard($scope0_reason, 4), $cg__input_author = _client_guard($scope0_reason, 5), $ui__input_wide = _unfilled_if($scope0_reason, 1), $wi__input_wide = _write_if($scope0_reason, 1), $sg__input_author = _server_guard($scope0_reason, 5), $fg__input_author = _filled_guard($scope0_reason, 5), $sg__input_owner = _server_guard($scope0_reason, 3), $fg__input_owner = _filled_guard($scope0_reason, 3), $sg__input_editor = _server_guard($scope0_reason, 4), $fg__input_editor = _filled_guard($scope0_reason, 4);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_user__closures = /* @__PURE__ */ new Set();
	const $input_owner__closures = /* @__PURE__ */ new Set();
	const $input_editor__closures = /* @__PURE__ */ new Set();
	const $input_author__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.wide ? wide_default : "main", {}, 34, _content_resume("a2", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		badge_default({ user: input.user });
		_patch_child_end();
		_set_scope_reason(_updates_from($scope0_reason, 3) << 1);
		const $childScope2 = _peek_scope_id($scope1_id, "b", 1);
		badge_default({ user: input.owner });
		_patch_child_end();
		_set_scope_reason(_updates_from($scope0_reason, 4) << 1);
		const $childScope3 = _peek_scope_id($scope1_id, "c", 2);
		badge_default({ user: input.editor });
		_patch_child_end();
		_set_scope_reason(_updates_from($scope0_reason, 5) << 1);
		const $childScope4 = _peek_scope_id($scope1_id, "d", 3);
		badge_default({ user: input.author });
		_patch_child_end();
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "a3", $cg__input_user);
		_unfilled_if($scope0_reason, 3) && _patch_subscribe($scope1_id, "a4", $cg__input_owner);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "a5", $cg__input_editor);
		_unfilled_if($scope0_reason, 5) && _patch_subscribe($scope1_id, "a6", $cg__input_author);
		_subscribe(_unfilled_if($scope0_reason, 5) && $input_author__closures, _subscribe(_unfilled_if($scope0_reason, 4) && $input_editor__closures, _subscribe(_unfilled_if($scope0_reason, 3) && $input_owner__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_user__closures, _scope($scope1_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			a: _existing_scope($childScope),
			b: _existing_scope($childScope2),
			c: _existing_scope($childScope3),
			d: _existing_scope($childScope4)
		}), $cg__input_user && "a3", 0), $cg__input_owner && "a4", 0), $cg__input_editor && "a5", 0), $cg__input_author && "a6", 0);
		_resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || (_filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "xg", input.user) && _patch_subscribers($scope0_id, "a7", "g"), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "xh", input.owner) && _patch_subscribers($scope0_id, "a8", "h"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xi", input.editor) && _patch_subscribers($scope0_id, "a9", "i"), _filled_guard($scope0_reason, 5) && _patch_write($scope0_id, "xj", input.author) && _patch_subscribers($scope0_id, "a10", "j")), {
		j: input.author,
		i: input.editor,
		h: input.owner,
		g: input.user
	})]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	const owner = input.owner;
	const { name: editor } = input.editor;
	const author = input.author;
	$fg__input_author && _patch_write($scope0_id, "xq", author?.name, !$sg__input_author);
	const readAuthor = _bind_resume(function() {
		return author.name;
	}, "a0", $scope0_id);
	_html(`<button>${_text_mark($scope0_id, "c", "", 1, 0, 0)}</button>${_el_mark($scope0_id, "b")}`);
	_script($scope0_id, "a1");
	_scope($scope0_id, {
		g: $wi__input_wide && ($ui__input_wide || _unfilled_if($scope0_reason, 2)) && input.user,
		h: $wi__input_wide && ($ui__input_wide || _unfilled_if($scope0_reason, 3)) && input.owner,
		i: $wi__input_wide && ($ui__input_wide || _unfilled_if($scope0_reason, 4)) && input.editor,
		j: $wi__input_wide && ($ui__input_wide || _unfilled_if($scope0_reason, 5)) && input.author,
		k: input.user?.name,
		m: owner?.name,
		o: editor,
		q: author?.name,
		r: readAuthor,
		t: _write_if($scope0_reason, 2) && $input_user__closures,
		u: _write_if($scope0_reason, 3) && $input_owner__closures,
		v: _write_if($scope0_reason, 4) && $input_editor__closures,
		w: _write_if($scope0_reason, 5) && $input_author__closures
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_wide && _patch_write($scope0_id, "xg", input.user, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "a7", "g"), $fg__input_owner && $ui__input_wide && _patch_write($scope0_id, "xh", input.owner, !$sg__input_owner) && _patch_subscribers($scope0_id, "a8", "h"), $fg__input_editor && $ui__input_wide && _patch_write($scope0_id, "xi", input.editor, !$sg__input_editor) && _patch_subscribers($scope0_id, "a9", "i"), $fg__input_author && $ui__input_wide && _patch_write($scope0_id, "xj", input.author, !$sg__input_author) && _patch_subscribers($scope0_id, "a10", "j"), _filled_guard($scope0_reason, 6) && _patch_write($scope0_id, "xk", input.user?.name, !_server_guard($scope0_reason, 6)), $fg__input_owner && _patch_write($scope0_id, "xm", owner?.name, !$sg__input_owner), $fg__input_editor && _patch_write($scope0_id, "xo", editor, !$sg__input_editor), $fg__input_author && _patch_write($scope0_id, "xr", readAuthor, !$sg__input_author));
}, 1);
