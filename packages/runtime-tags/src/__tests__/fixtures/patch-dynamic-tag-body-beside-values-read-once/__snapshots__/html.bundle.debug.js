// tags/wide.marko
const $template$2 = "<main class=wide><!></main>";
const $walks$2 = "D%l";
const $setup$2 = [[]];
_shells({ "__tests__/tags/wide.marko": "__tests__/tags/wide.marko;D%;<main class=wide><!></main>" });
var wide_default = _template("__tests__/tags/wide.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main class=wide>");
	_dynamic_tag($scope0_id, "#text/0", input.content, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</main>");
	_scope($scope0_id, {}, "__tests__/tags/wide.marko", 0);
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
const $template = "<!><!><button> </button>";
const $walks = "b%b D l";
function wrapped(name) {
	return new Proxy(new Map([["0", name + " wrapped"]]), { get(map, key) {
		const value = map[key];
		return typeof value === "function" ? value.bind(map) : value;
	} });
}
const $setup = [[], ["__tests__/template.marko/effect#0"]];
_shells({
	"__tests__/template.marko/content#1": [[
		[],
		[],
		["#childScope/0>", $setup$1]
	]],
	"__tests__/template.marko": "__tests__/template.marko !__tests__/template.marko/effect#0;b%b D ;<!><!><button> </button>"
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_user = _client_guard($scope0_reason, 2), $ui__input_wide = _unfilled_if($scope0_reason, 1);
	const $scope0_id = _scope_id(), $scope0_page = _page_render();
	const $input_user__closures = new Set();
	_dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 1) ? 0 : input.wide ? wide_default : "main", {}, 10, _content_resume("__tests__/template.marko/content#1", () => {
		const $scope1_id = _scope_id();
		const $scope1_reason = _scope_reason();
		_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
		const $childScope = _peek_scope_id($scope1_id, "#childScope/0", 0);
		badge_default({ user: input.user });
		_patch_child_end();
		_unfilled_if($scope0_reason, 2) && _patch_subscribe($scope1_id, "__tests__/template.marko/subscribe/input_user#2", $cg__input_user);
		_subscribe(_unfilled_if($scope0_reason, 2) && $input_user__closures, _scope($scope1_id, {
			_: _write_if($scope0_reason, 0) && _scope_with_id($scope0_id),
			"#childScope/0": _existing_scope($childScope)
		}, "__tests__/template.marko", "10:4"), $cg__input_user && "__tests__/template.marko/subscribe/input_user#2", 0);
		_resume_branch($scope1_id);
	}, $scope0_id, ($scope) => [$scope && ($scope0_page || _filled_guard($scope0_reason, 2) && _patch_write($scope0_id, "PatchMarkedWrite:input_user", input.user) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_user#3", "input_user"), { input_user: input.user })]), 0, _write_guard($scope0_reason, 1), $scope0_reason, 1);
	const map = wrapped(input.user.name);
	let shown = "";
	_html(`<button>${_text_mark($scope0_id, "#text/2", shown, 1, 0, 0)}</button>${_el_mark($scope0_id, "#button/1")}`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, {
		input_user: _write_if($scope0_reason, 1) && ($ui__input_wide || _unfilled_if($scope0_reason, 2)) && input.user,
		input_once: input.once,
		input_same: input.same,
		input_own: input.own,
		map,
		"ClosureScopes:input_user/13": _write_if($scope0_reason, 2) && $input_user__closures
	}, "__tests__/template.marko", 0, {
		input_user: ["input.user"],
		input_once: ["input.once"],
		input_same: ["input.same"],
		input_own: ["input.own"],
		map: "11:8"
	}) || (_filled_guard($scope0_reason, 2) && $ui__input_wide && _patch_write($scope0_id, "PatchMarkedWrite:input_user", input.user, !_server_guard($scope0_reason, 2)) && _patch_subscribers($scope0_id, "__tests__/template.marko/subscribers/input_user#3", "input_user"), _filled_guard($scope0_reason, 4) && _patch_write($scope0_id, "PatchMarkedWrite:input_once", input.once, !_server_guard($scope0_reason, 4)), _filled_guard($scope0_reason, 5) && _patch_write($scope0_id, "PatchMarkedWrite:input_same", input.same, !_server_guard($scope0_reason, 5)), _filled_guard($scope0_reason, 6) && _patch_write($scope0_id, "PatchMarkedWrite:input_own", input.own, !_server_guard($scope0_reason, 6)), _filled_guard($scope0_reason, 3) && _patch_write($scope0_id, "PatchMarkedWrite:map", map, !_server_guard($scope0_reason, 3)));
}, 1);
