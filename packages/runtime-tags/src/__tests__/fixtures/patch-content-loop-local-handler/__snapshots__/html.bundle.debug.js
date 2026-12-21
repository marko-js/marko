// tags/menu.marko
const $template$1 = "<!><!><!>";
const $walks$1 = "b%c";
const $setup$1 = [[]];
_shells({
	"__tests__/tags/menu.marko": "__tests__/tags/menu.marko;b%;<!><!><!>",
	"__tests__/tags/menu.marko/shell#0": "__tests__/tags/menu.marko/shell#0;b%;<!><!><!>"
});
var menu_default = _template("__tests__/tags/menu.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_for_of(input.item, (it) => {
		const $scope1_id = _scope_id();
		_dynamic_tag($scope1_id, "#text/0", _client_renders($scope0_reason, 0) ? 0 : it, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {}, "__tests__/tags/menu.marko", "1:2");
	}, 0, $scope0_id, "#text/0", 1, 1, 1, 0, 0, "__tests__/tags/menu.marko/shell#0", $scope0_reason, 0);
	_scope($scope0_id, {}, "__tests__/tags/menu.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<p> </p>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}&D l`)("b%c");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({
	"__tests__/template.marko/content#0": "__tests__/template.marko/content#0 !__tests__/template.marko/effect#2; D l ;<button> </button><span></span>",
	"__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}&D l`)("b%c")};${((_w0) => `<!>${_w0}<p> </p>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let picked = "none";
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	let $item;
	forOf(input.items, (x) => $item = attrTags($item, { content: _content("__tests__/template.marko/content#0", () => {
		const $scope1_reason = _scope_reason();
		const $scope1_id = _scope_id();
		_patch_write($scope1_id, "PatchMarkedWrite:x_name", x?.name);
		_html(`<button${_attr_class("b" + x.id, $scope1_id, "#button/0")}>${_text_mark($scope1_id, "#text/1", x.name, 1, 4, 0)}</button>${_el_mark($scope1_id, "#button/0")}<span></span>${_el_mark($scope1_id, "#span/2")}`);
		_script($scope1_id, "__tests__/template.marko/effect/x_name#1", 1, 1);
		_script($scope1_id, "__tests__/template.marko/effect#2");
		_scope($scope1_id, {
			x_name: x?.name,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "4:6", { x_name: 0 });
	}, $scope0_id, 0) }));
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	menu_default({ item: $item });
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/1", picked, 1, 0, 0)}</p>`);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
