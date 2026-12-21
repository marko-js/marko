// card.marko
const $template$1 = "<div><!> <!></div>";
const $walks$1 = " D%c%l";
const $setup$1 = [[], ["__tests__/card.marko/effect#0"]];
_shells({ "__tests__/card.marko": "__tests__/card.marko !__tests__/card.marko/effect#0; D%c%;<div><!> <!></div>" });
var card_default = _template("__tests__/card.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let c = 0;
	_html(`<div>${_text_mark($scope0_id, "#text/1", input.user.name, _write_guard($scope0_reason, 0), $scope0_reason, 0)} ${_text_mark($scope0_id, "#text/2", c, 2)}</div>${_el_mark($scope0_id, "#div/0")}`);
	_script($scope0_id, "__tests__/card.marko/effect#0");
	_patch_let($scope0_id, "__tests__/card.marko/fill/c#1", c);
	_scope($scope0_id, { c }, "__tests__/card.marko", 0, { c: "1:6" });
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button class=inc> </button><!>${_w0}<!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` D l%b/${_w0}&%c`)($walks$1);
const $Card_withLoadAssets = withLoadAssets(() => card_default, "__tests__/card.marko", flush, "ready:__tests__/card.marko");
const $setup = [
	[],
	["__tests__/template.marko/effect#0"],
	["#childScope/3>", $setup$1]
];
_shells({
	"__tests__/template.marko": [$setup, `;${((_w0) => ` D l%b/${_w0}&%c`)($walks$1)};${((_w0) => `<button class=inc> </button><!>${_w0}<!><!>`)($template$1)}`],
	"__tests__/template.marko/shell#2": [[
		[],
		[],
		["#childScope/1>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `b%b/${_w0}&b`)($walks$1)};${/*@__PURE__*/ ((_w0) => `<!><!>${_w0}<!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 1), $fg__input_user = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	let n = 0;
	_html(`<button class=inc>${_text_mark($scope0_id, "#text/1", n)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/3", 0);
	$Card_withLoadAssets({ user: input.user });
	_patch_child_end();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 2) << 1);
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/1", 1);
			$Card_withLoadAssets({ user: input.user2 });
			_patch_child_end();
			_client_guard($scope0_reason, 2) && _patch_render($scope1_id, "__tests__/template.marko/setup/input_user2#3");
			_scope($scope1_id, {
				_: _write_if($scope0_reason, 2) && _scope_with_id($scope0_id),
				"#childScope/1": _existing_scope($childScope2)
			}, "__tests__/template.marko", "6:2");
			return 0;
		}
	}, $scope0_id, "#text/4", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/template.marko/shell#2"], $scope0_reason, 1);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	$fg__input_user && _client_guard($scope0_reason, 1) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_user2#3", "input_user2");
	_patch_let($scope0_id, "__tests__/template.marko/fill/n#1", n);
	_scope($scope0_id, {
		input_user2: _write_if($scope0_reason, 1) && ($ui__input_show || _unfilled_if($scope0_reason, 2)) && input.user2,
		n,
		"#childScope/3": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_user2: ["input.user2"],
		n: "3:6"
	}) || $fg__input_user && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_user2", input.user2, !_server_guard($scope0_reason, 2));
}, 1);
