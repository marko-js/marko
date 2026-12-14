// child.marko
const $template = "<!><!><!>";
const $setup$1 = [[[
	"Ta",
	"a4",
	"a3",
	"a2"
]]];
_shells({
	a5: "a5;D%c%;<em><!> <!></em>",
	a3: "a3",
	a4: [[[["Pa", "a5"]]], ";b%;<!><!><!>"],
	a: [$setup$1, ";b%;<!><!><!>"]
});
var child_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$1 = $global();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", $global$1.promise, (v) => {
			const $scope4_id = _scope_id();
			_html(`<em>${_text_mark($scope4_id, "a", $global$1.name, 1, 4, 0)} ${_text_mark($scope4_id, "b", v, 2, 4, 0)}</em>`);
			_fill_global_subscribe("a0", $scope4_id);
			_scope($scope4_id, {});
		}, 1, 0, 1);
		_fill_global_subscribe("a1", $scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<i>loading</i>");
	}, () => {
		_scope_reason();
		_scope_id();
		_html("<s>caught</s>");
	}, "a2", "a3", "a4");
});

// template.marko
const $Child_withLoadAssets = withLoadAssets(() => child_default, "a", flush, "_a");
const $setup = [
	[],
	[],
	["b>", $setup$1]
];
_shells({ b: [$setup, `;${((_w0) => `D%b/${_w0}&l`)("b%c")};${((_w0) => `<main><!>${_w0}</main>`)($template)}`] });
var template_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	const $childScope = _peek_scope_id($scope0_id, "b", 0);
	$Child_withLoadAssets({});
	_patch_child_end();
	_html("</main>");
	_scope($scope0_id, { b: _existing_scope($childScope) });
}, 1);
