// tags/member.marko
_shells({ b: "b," });
var member_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $return = $global().name;
	_fill_global_subscribe("b0", $scope0_id);
	return $return;
});

// tags/profile.marko
const $template = "<!><!><p> </p>";
const $walks = "b1bD l";
const $setup$1 = [[]];
_shells({ c: "c;b1bD ;<!><!><p> </p>" });
var profile_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const $inputshowNameMember_scope = _peek_scope_id();
	let name = _dynamic_tag($scope0_id, "a", _client_renders($scope0_reason, 0) ? 0 : input.showName && member_default, {}, 2, 0, 0, 1, $scope0_reason, 0);
	_var($scope0_id, "b", $inputshowNameMember_scope, "c0");
	_html(`<p>${_text_mark($scope0_id, "c", name, 1, (2 | _updates_from($scope0_reason, 0)) << 1, 0)}</p>`);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [
	[],
	[],
	["d>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `0&D l/${_w0}&`)($walks)};${((_w0) => `<p> </p>${_w0}`)($template)}`] });
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	const Greeting = { content: _content("a1", ({ name }) => {
		_scope_id();
		_scope_reason();
		return "Hello " + name;
	}, $scope0_id) };
	const $unfilled = _unfilled_if();
	const $childScope = _peek_scope_id($scope0_id, "a", 0, $unfilled);
	let message = Greeting.content({ name: $global$1.name });
	$unfilled && _var($scope0_id, "b", $childScope, "a0");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "c", message, 1, 4, 0)}</p>`);
	_set_scope_reason(0);
	const $childScope2 = _peek_scope_id($scope0_id, "d", 1);
	profile_default({ showName: true });
	_patch_child_end();
	_fill_global_subscribe("a2", $scope0_id);
	_scope($scope0_id, {
		a: _existing_scope($childScope),
		d: _existing_scope($childScope2)
	});
}, 1);
