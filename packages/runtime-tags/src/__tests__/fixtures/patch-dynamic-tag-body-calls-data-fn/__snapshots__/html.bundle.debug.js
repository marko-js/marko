// tags/link.marko
const $template$1 = "<a><!></a>";
const $walks$1 = " D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/link.marko": "__tests__/tags/link.marko; D%;<a><!></a>" });
var link_default = _template("__tests__/tags/link.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html(`<a${_attr("href", input.href, $scope0_id, "#a/0", $scope0_reason, 0)}>`);
	_dynamic_tag($scope0_id, "#text/1", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	_html(`</a>${_el_mark($scope0_id, "#a/0", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {}, "__tests__/tags/link.marko", 0);
});

// template.marko
const $template = "<!><!><!>";
const $walks = "b%c";
const $setup = [[]];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0;D ;<b> </b>",
	"__tests__/template.marko": "__tests__/template.marko;b%;<!><!><!>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_user = _client_guard($scope0_reason, 4), $wg__input_user = _write_guard($scope0_reason, 4), $ui__input_on__OR__input_href = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 2), $fg__input_href = _filled_guard($scope0_reason, 3);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_user__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.on ? link_default : "span", { href: input.href }, 1, _content_resume("__tests__/template.marko/content#0", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_html(`<b>${_text_mark($scope1_id, "#text/0", input.user.name(), $wg__input_user, $scope0_reason, 4)}</b>`);
		_unfilled_if($scope0_reason, 4) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_user#1", $cg__input_user);
		_subscribe(_unfilled_if($scope0_reason, 4) && $input_user__closures, _scope($scope1_id, { _: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id) }, "__tests__/template.marko", "2:4"), $cg__input_user && "__tests__/template.marko/subscribe/input_user#1", $wg__input_user);
		$wg__input_user || _resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_user", input.user) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_user#3", "input_user"), { input_user: input.user })]), 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	(!_client_guard($scope0_reason, 2) || !_client_guard($scope0_reason, 3)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_on+input_href#2", (($fg__input_on ? " input_on" : "") + ($fg__input_href ? " input_href" : "")).slice(1), $scope0_reason, 0);
	_scope($scope0_id, {
		input_on: _write_if($scope0_reason, 3) && $ui__input_on__OR__input_href && input.on,
		input_href: _write_if($scope0_reason, 2) && $ui__input_on__OR__input_href && input.href,
		input_user: _write_if($scope0_reason, 0) && ($ui__input_on__OR__input_href || _unfilled_if($scope0_reason, 4)) && input.user,
		"ClosureScopes:input_user/7": _write_if($scope0_reason, 4) && $input_user__closures
	}, "__tests__/template.marko", 0, {
		input_on: ["input.on"],
		input_href: ["input.href"],
		input_user: ["input.user"]
	}) || ($fg__input_on && _unfilled_if($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 2)), $fg__input_href && _unfilled_if($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_href", input.href, !_server_guard($scope0_reason, 3)), _filled_guard($scope0_reason, 4) && $ui__input_on__OR__input_href && _patch_write($scope0_id, "PatchMarkedWrite:input_user", input.user, !_server_guard($scope0_reason, 4)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_user#3", "input_user"));
}, 1);
