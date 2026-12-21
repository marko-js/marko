// tags/wide.marko
_shells({
	c0: "c0;b%;<!><!><!>",
	c: "c;b%;<!><!><!>",
	c2: "c2;b%;<!><!><!>"
});
var wide_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 4), $wg__input_content = _write_guard($scope0_reason, 4), $wi__input_open__OR__input_href__OR__input_content = _write_if($scope0_reason, 1), $ui__input_open = _unfilled_if($scope0_reason, 2), $ui__input_open__OR__input_href = _unfilled_if($scope0_reason, 0), $cg__input_href = _client_guard($scope0_reason, 3), $fg__input_href = _filled_guard($scope0_reason, 3), $cg__input_open = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_content__closures;
	_if(() => {
		if (input.open) {
			const $scope1_id = _scope_id();
			$input_content__closures ||= /* @__PURE__ */ new Set();
			_dynamic_tag($scope1_id, "a", _client_renders($scope0_reason, 3) ? 0 : input.href ? "a" : "main", {
				class: "wide",
				href: input.href
			}, 9, _content("c0", () => {
				const $scope2_id = _scope_id();
				_scope_reason();
				_dynamic_tag($scope2_id, "a", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 4);
				$cg__input_content && _patch_render($scope2_id, "c1");
				$wi__input_open__OR__input_href__OR__input_content && _subscribe(_unfilled_if($scope0_reason, 4) && $input_content__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_content && "c1", $wg__input_content);
				$wg__input_content || $wi__input_open__OR__input_href__OR__input_content && _resume_branch($scope2_id);
			}, $scope1_id, 0), 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
			$cg__input_href && _patch_render($scope1_id, "c3");
			$wi__input_open__OR__input_href__OR__input_content && _scope($scope1_id, { _: _scope_with_id($scope0_id) });
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["c2"], $scope0_reason, 2);
	$fg__input_href && $cg__input_open && _patch_render($scope0_id, "c3", "e");
	_scope($scope0_id, {
		e: _write_if($scope0_reason, 2) && ($ui__input_open || _unfilled_if($scope0_reason, 3)) && input.href,
		f: _write_if($scope0_reason, 0) && ($ui__input_open__OR__input_href || _unfilled_if($scope0_reason, 4)) && input.content,
		h: _write_if($scope0_reason, 4) && $input_content__closures
	}) || ($fg__input_href && $ui__input_open && _patch_write($scope0_id, "xe", input.href, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_open__OR__input_href && _patch_write($scope0_id, "xf", input.content, !_server_guard($scope0_reason, 4)) && ($cg__input_open || $cg__input_href) && _patch_subscribers($scope0_id, "c4", "f"));
});

// tags/badge.marko
const $template = "<i> </i>";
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
	a0: [[
		[],
		[],
		["a>", $setup]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template}`],
	a: "a;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_user = _client_guard($scope0_reason, 4), $ui__input_wide__OR__input_href = _unfilled_if($scope0_reason, 0), $fg__input_wide = _filled_guard($scope0_reason, 2), $fg__input_href = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_user__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.wide ? wide_default : "p", {
		open: true,
		href: input.href
	}, 9, _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_set_scope_reason(_updates_from($scope0_reason, 4) << 1);
		const $childScope = _peek_scope_id($scope1_id, "a", 0);
		badge_default({ user: input.user });
		_patch_child_end();
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "a1", $cg__input_user);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_user__closures, _scope($scope1_id, {
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
			a: _existing_scope($childScope)
		}), $cg__input_user && "a1", 0);
		_resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xg", input.user) && _patch_subscribers($scope0_id, "a3", "g"), { g: input.user })]), 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 2) || !_client_guard($scope0_reason, 3)) && _patch_render($scope0_id, "a2", (($fg__input_wide ? " d" : "") + ($fg__input_href ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 3) && $ui__input_wide__OR__input_href && input.wide,
		e: _write_if($scope0_reason, 2) && $ui__input_wide__OR__input_href && input.href,
		g: _write_if($scope0_reason, 0) && ($ui__input_wide__OR__input_href || _unfilled_if($scope0_reason, 4)) && input.user,
		h: _write_if($scope0_reason, 4) && $input_user__closures
	}) || ($fg__input_wide && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xd", input.wide, !_server_guard($scope0_reason, 2)), $fg__input_href && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.href, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_wide__OR__input_href && _patch_write($scope0_id, "xg", input.user, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a3", "g"));
}, 1);
