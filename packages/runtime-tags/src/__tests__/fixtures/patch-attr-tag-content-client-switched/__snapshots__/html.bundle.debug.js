// tags/custom-tag.marko
const $template$1 = "<div><!></div>";
const $walks$1 = "D%l";
const $setup$1 = [[]];
_shells({ "__tests__/tags/custom-tag.marko": "__tests__/tags/custom-tag.marko;D%;<div><!></div>" });
var custom_tag_default = _template("__tests__/tags/custom-tag.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<div>");
	_dynamic_tag($scope0_id, "#text/0", input.thing, {}, 2, 0, 0, _write_guard($scope0_reason, 0), $scope0_reason, 0);
	_html("</div>");
	_scope($scope0_id, {}, "__tests__/tags/custom-tag.marko", 0);
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<button>toggle</button>${_w0}<!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => ` b/${_w0}&%c`)("D%l");
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/1>", $setup$1]
];
_shells({
	"__tests__/template.marko_4*content": "__tests__/template.marko_4*content,Goodbye",
	"__tests__/template.marko_3*content": "__tests__/template.marko_3*content,Hello",
	"__tests__/template.marko": [$setup, `;${((_w0) => ` b/${_w0}&%c`)("D%l")};${((_w0) => `<button>toggle</button>${_w0}<!><!>`)($template$1)}`]
});
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_name = _client_guard($scope0_reason, 1), $wg__input_name = _write_guard($scope0_reason, 1), $fg__input_x = _filled_guard($scope0_reason, 0), $wi__input_name = _write_if($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_name__closures = new Set();
	let on = true;
	_html(`<button>toggle</button>${_el_mark($scope0_id, "#button/0")}`);
	_set_scope_reason(2);
	let $thing;
	if (on) {
		$thing = attrTag({ content: _content("__tests__/template.marko_3*content", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_html("Hello");
		}, $scope0_id, 0) });
	} else {
		$thing = attrTag({ content: _content("__tests__/template.marko_4*content", () => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_html("Goodbye");
		}, $scope0_id, 0) });
	}
	const $childScope = _peek_scope_id($scope0_id, "#childScope/1", 0);
	custom_tag_default({ thing: $thing });
	_patch_child_end();
	_if(() => {
		if (on) {
			const $scope1_id = _scope_id();
			_set_scope_reason(_updates_from($scope0_reason, 0) << 1);
			let $thing2;
			if (input.x) {
				$thing2 = attrTag({ content: _content("__tests__/template.marko_2*content", () => {
					const $scope2_reason = _scope_reason();
					const $scope2_id = _scope_id();
					_html(`Hi ${_text_mark($scope2_id, "#text/0", input.name, $wg__input_name * 2)}`);
					$cg__input_name && _patch_render($scope2_id, "__tests__/template.marko_2_input_name#0:6/subscribe");
					_subscribe($wi__input_name && $input_name__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/template.marko", "14:8"), $cg__input_name && "__tests__/template.marko_2_input_name#0:6/subscribe", $wg__input_name);
				}, $scope1_id) });
			} else {
				$thing2 = attrTag({ content: _content("__tests__/template.marko_5*content", () => {
					_scope_reason();
					const $scope5_id = _scope_id();
					_html("Bye");
				}, $scope1_id) });
			}
			const $childScope2 = _peek_scope_id($scope1_id, "#childScope/0", 1);
			custom_tag_default({ thing: $thing2 });
			_patch_child_end();
			_client_guard($scope0_reason, 0) && _patch_render($scope1_id, "__tests__/template.marko_1_input_x#0:5/setup");
			_scope($scope1_id, { "#childScope/0": _write_if($scope0_reason, 0) && _existing_scope($childScope2) }, "__tests__/template.marko", "11:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, 1, 0, 0, 1);
	_script($scope0_id, "__tests__/template.marko_0");
	$fg__input_x && _patch_render($scope0_id, "__tests__/template.marko_1_input_x#0:5/setup", "input_x");
	_patch_let($scope0_id, "__tests__/template.marko_0_on#7/fill", on);
	_scope($scope0_id, {
		input_x: input.x,
		input_name: input.name,
		on,
		"#childScope/1": _existing_scope($childScope),
		"ClosureScopes:input_name/9": $wi__input_name && $input_name__closures
	}, "__tests__/template.marko", 0, {
		input_x: ["input.x"],
		input_name: ["input.name"],
		on: "1:6"
	}) || ($fg__input_x && _patch_write($scope0_id, "PatchMarkedWrite:input_x", input.x, !_server_guard($scope0_reason, 0)), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "PatchMarkedWrite:input_name", input.name, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "__tests__/template.marko_0_input_name#6/subscribers", "input_name"));
}, 1);
