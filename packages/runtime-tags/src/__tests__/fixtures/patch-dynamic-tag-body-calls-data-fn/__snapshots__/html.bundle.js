// tags/link.marko
_shells({ b: "b; D%;<a><!></a>" });
var link_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<a${_attr("href", input.href, $scope0_id, "a", $scope0_reason, 0)}>`);
	_dynamic_tag($scope0_id, "b", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html(`</a>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {});
});

// template.marko
_shells({
	a0: "a0;D ;<b> </b>",
	a: "a;b%;<!><!><!>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_user = _client_guard($scope0_reason, 4), $wg__input_user = _write_guard($scope0_reason, 4), $ui__input_on__OR__input_href = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 2), $fg__input_href = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_user__closures = /* @__PURE__ */ new Set();
	_dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.on ? link_default : "span", { href: input.href }, 1, _content_resume("a0", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html(`<b>${_text_mark($scope1_id, "a", input.user.name(), $wg__input_user, $scope0_reason, 4)}</b>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "a1", $cg__input_user);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_user__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }), $cg__input_user && "a1", $wg__input_user);
		$wg__input_user || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "xg", input.user) && _patch_subscribers($scope0_id, "a3", "g"), { g: input.user })]), 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 2) || !_client_guard($scope0_reason, 3)) && _patch_render($scope0_id, "a2", (($fg__input_on ? " d" : "") + ($fg__input_href ? " e" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		d: _write_if($scope0_reason, 3) && $ui__input_on__OR__input_href && input.on,
		e: _write_if($scope0_reason, 2) && $ui__input_on__OR__input_href && input.href,
		g: _write_if($scope0_reason, 0) && ($ui__input_on__OR__input_href || _unfilled_if($scope0_reason, 4)) && input.user,
		h: _write_if($scope0_reason, 4) && $input_user__closures
	}) || ($fg__input_on && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "xd", input.on, !_server_guard($scope0_reason, 2)), $fg__input_href && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "xe", input.href, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_on__OR__input_href && _patch_write($scope0_id, "xg", input.user, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "a3", "g"));
}, 1);
