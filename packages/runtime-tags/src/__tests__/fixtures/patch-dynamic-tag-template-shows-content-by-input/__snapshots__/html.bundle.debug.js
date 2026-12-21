// tags/wide.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/wide.marko/content#0": "__tests__/tags/wide.marko/content#0;b%;<!><!><!>",
	"__tests__/tags/wide.marko": "__tests__/tags/wide.marko;b%;<!><!><!>",
	"__tests__/tags/wide.marko/shell#2": "__tests__/tags/wide.marko/shell#2;b%;<!><!><!>"
});
var wide_default = _template("__tests__/tags/wide.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_content = _client_guard($scope0_reason, 4), $wg__input_content = _write_guard($scope0_reason, 4), $wi__input_open__OR__input_href__OR__input_content = _write_if($scope0_reason, 1), $ui__input_open = _unfilled_if($scope0_reason, 2), $ui__input_open__OR__input_href = _unfilled_if($scope0_reason, 0), $cg__input_href = _client_guard($scope0_reason, 3), $fg__input_href = _filled_guard($scope0_reason, 3), $cg__input_open = _client_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let $input_content__closures;
	_if(() => {
		if (input.open) {
			const $scope1_id = _scope_id();
			$input_content__closures ||= new Set();
			_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 3) ? 0 : input.href ? "a" : "main", {
				class: "wide",
				href: input.href
			}, 9, _content("__tests__/tags/wide.marko/content#0", () => {
				const $scope2_id = _scope_id();
				const $scope2_reason = _scope_reason();
				_dynamic_tag($scope2_id, "#text/0", input.content, {}, 2, 0, 0, $wg__input_content, $scope0_reason, 4);
				$cg__input_content && _patch_render($scope2_id, "__tests__/tags/wide.marko/subscribe/input_content#1");
				$wi__input_open__OR__input_href__OR__input_content && _subscribe(_unfilled_if($scope0_reason, 4) && $input_content__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/wide.marko", "2:6"), $cg__input_content && "__tests__/tags/wide.marko/subscribe/input_content#1", $wg__input_content);
				$wg__input_content || $wi__input_open__OR__input_href__OR__input_content && _resume_branch($scope2_id);
			}, $scope1_id, 0), 0, _write_guard($scope0_reason, 3), $scope0_reason, 3);
			$cg__input_href && _patch_render($scope1_id, "__tests__/tags/wide.marko/setup/input_href#3");
			$wi__input_open__OR__input_href__OR__input_content && _scope($scope1_id, { _: _scope_with_id($scope0_id) }, "__tests__/tags/wide.marko", "1:2");
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 2), 1, 0, 0, ["__tests__/tags/wide.marko/shell#2"], $scope0_reason, 2);
	$fg__input_href && $cg__input_open && _patch_render($scope0_id, "__tests__/tags/wide.marko/setup/input_href#3", "input_href");
	_scope($scope0_id, {
		input_href: _write_if($scope0_reason, 2) && ($ui__input_open || _unfilled_if($scope0_reason, 3)) && input.href,
		input_content: _write_if($scope0_reason, 0) && ($ui__input_open__OR__input_href || _unfilled_if($scope0_reason, 4)) && input.content,
		"ClosureScopes:input_content/7": _write_if($scope0_reason, 4) && $input_content__closures
	}, "__tests__/tags/wide.marko", 0, {
		input_href: ["input.href"],
		input_content: ["input.content"]
	}) || ($fg__input_href && $ui__input_open && _patch_write($scope0_id, "PatchMarkedWrite:input_href", input.href, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_open__OR__input_href && _patch_write($scope0_id, "PatchMarkedWrite:input_content", input.content, !_server_guard($scope0_reason, 4)) && ($cg__input_open || $cg__input_href) && _patch_subscribers($scope0_id, "__tests__/tags/wide.marko/subscribers/input_content#4", "input_content"));
});

// tags/badge.marko
const $template$1 = "<i> </i>";
const $walks$1 = "D l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/badge.marko": "__tests__/tags/badge.marko;D ;<i> </i>" });
var badge_default = _template("__tests__/tags/badge.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<i>${_text_mark($scope0_id, "#text/0", input.user.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</i>`);
	_scope($scope0_id, {}, "__tests__/tags/badge.marko", 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template$1}`],
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_user = _client_guard($scope0_reason, 4), $ui__input_wide__OR__input_href = _unfilled_if($scope0_reason, 0), $fg__input_wide = _filled_guard($scope0_reason, 2), $fg__input_href = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_user__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.wide ? wide_default : "p", {
		open: true,
		href: input.href
	}, 9, _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_set_scope_reason(_updates_from($scope0_reason, 4) << 1);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		badge_default({ user: input.user });
		_patch_child_end();
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_user#1", $cg__input_user);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_user__closures, _scope($scope1_id, {
			_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "2:4"), $cg__input_user && "__tests__/template.marko/subscribe/input_user#1", 0);
		_resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_user", input.user) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_user#3", "input_user"), { input_user: input.user })]), 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 2) || !_client_guard($scope0_reason, 3)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_wide+input_href#2", (($fg__input_wide ? " input_wide" : "") + ($fg__input_href ? " input_href" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_wide: _write_if($scope0_reason, 3) && $ui__input_wide__OR__input_href && input.wide,
		input_href: _write_if($scope0_reason, 2) && $ui__input_wide__OR__input_href && input.href,
		input_user: _write_if($scope0_reason, 0) && ($ui__input_wide__OR__input_href || _unfilled_if($scope0_reason, 4)) && input.user,
		"ClosureScopes:input_user/7": _write_if($scope0_reason, 4) && $input_user__closures
	}, "__tests__/template.marko", 0, {
		input_wide: ["input.wide"],
		input_href: ["input.href"],
		input_user: ["input.user"]
	}) || ($fg__input_wide && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_wide", input.wide, !_server_guard($scope0_reason, 2)), $fg__input_href && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_href", input.href, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_wide__OR__input_href && _patch_write($scope0_id, "PatchMarkedWrite:input_user", input.user, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_user#3", "input_user"));
}, 1);
