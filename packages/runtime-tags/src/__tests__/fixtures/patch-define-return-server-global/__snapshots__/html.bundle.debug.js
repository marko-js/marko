// tags/member.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = [[]];
_shells({ "__tests__/tags/member.marko": "^__tests__/tags/member.marko," });
var member_default = _template("__tests__/tags/member.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$2 = $global();
	const $return = $global$2.name;
	_fill_global_subscribe("__tests__/tags/member.marko/global/$global_name#0", $scope0_id);
	return $return;
});

// tags/profile.marko
const $template$1 = "<!><!><p> </p>";
const $walks$1 = "b1bD l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/profile.marko": "__tests__/tags/profile.marko;b1bD ;<!><!><p> </p>" });
var profile_default = _template("__tests__/tags/profile.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $inputshowNameMember_scope = _peek_scope_id();
	let name = _dynamic_tag($scope0_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : input.showName && member_default, {}, 2, 0, 0, 1, $scope0_reason, 0, 0, void 0, 0, 1);
	_var($scope0_id, "#scopeOffset/1", $inputshowNameMember_scope, "__tests__/tags/profile.marko/var/name#0");
	_html(`<p>${_text_mark($scope0_id, "#text/2", name, 1, (2 | _updates_from($scope0_reason, 0)) << 1, 0)}</p>`);
	_scope($scope0_id, {}, "__tests__/tags/profile.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<p> </p>${_w0}`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `0&D l/${_w0}&`)($walks$1);
const $setup = [
	[],
	[],
	["#childScope/3>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `0&D l/${_w0}&`)($walks$1)};${((_w0) => `<p> </p>${_w0}`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const Greeting = { content: _content("__tests__/template.marko/content#1", ({ name }) => {
		const $scope1_id = _scope_id();
		_scope_reason();
		const $return = "Hello " + name;
		return $return;
	}, $scope0_id) };
	const $unfilled = _unfilled_if();
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, $unfilled);
	let message = Greeting.content({ name: $global$1.name });
	$unfilled && _var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/message#0");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/2", message, 1, 4, 0)}</p>`);
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "#childScope/3", 1);
	profile_default({ showName: true });
	_patch_child_end();
	_fill_global_subscribe("__tests__/template.marko/global/$global_name#2", $scope0_id);
	_scope($scope0_id, {
		"#childScope/0": _existing_scope($childScope),
		"#childScope/3": _existing_scope($childScope2)
	}, "__tests__/template.marko", 0);
}, 1);
