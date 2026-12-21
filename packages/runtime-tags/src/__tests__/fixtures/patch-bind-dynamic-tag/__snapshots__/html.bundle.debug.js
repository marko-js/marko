// tags/child.marko
const $template$2 = "<!><!><!>";
const $walks$2 = "b%c";
const $setup$2 = [[]];
_shells({
	"__tests__/tags/child.marko": "__tests__/tags/child.marko;b%;<!><!><!>",
	"__tests__/tags/child.marko/shell#1": "__tests__/tags/child.marko/shell#1 !__tests__/tags/child.marko/effect#0;Db%l ;<span>Seen <!></span><button>+</button>"
});
var child_default = _template("__tests__/tags/child.marko", (input) => {
	const $scope0_reason = _scope_reason(), $ui__input_show = _unfilled_if($scope0_reason, 0), $fg__input_on = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let count = 0;
			_html(`<span>Seen ${_text_mark($scope1_id, "#text/0", count, 2)}</span><button>+</button>${_el_mark($scope1_id, "#button/1")}`);
			_script($scope1_id, "__tests__/tags/child.marko/effect#0");
			_client_guard($scope0_reason, 1) && _patch_render($scope1_id, "__tests__/tags/child.marko/setup/input_on#3");
			const $countChange = input.on || void 0;
			_patch_let($scope1_id, "__tests__/tags/child.marko/fill/count#2", count, $countChange, 0, 0);
			_patch_bind($scope1_id, "PatchWrite:TagVariableChange:count", $countChange);
			_scope($scope1_id, {
				count,
				_: _write_if($scope0_reason, 1) && _scope_with_id($scope0_id),
				"TagVariableChange:count": $countChange
			}, "__tests__/tags/child.marko", "1:2", {
				count: "2:8",
				"TagVariableChange:count": ["countChange", "2:8"]
			});
			return 0;
		}
	}, $scope0_id, "#text/0", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["__tests__/tags/child.marko/shell#1"], $scope0_reason, 0);
	$fg__input_on && _client_guard($scope0_reason, 0) && _patch_render($scope0_id, "__tests__/tags/child.marko/setup/input_on#3", "input_on");
	_scope($scope0_id, { input_on: _write_if($scope0_reason, 0) && ($ui__input_show || _unfilled_if($scope0_reason, 1)) && input.on }, "__tests__/tags/child.marko", 0, { input_on: ["input.on"] }) || $fg__input_on && $ui__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_on", input.on, !_server_guard($scope0_reason, 1));
});

// tags/store.marko
const $template$1 = "";
const $walks$1 = "";
const $setup$1 = [[]];
_shells({ "__tests__/tags/store.marko": "^__tests__/tags/store.marko !," });
_stateful_return("__tests__/tags/store.marko");
var store_default = _template("__tests__/tags/store.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let last = 0;
	const $return = {
		last,
		set: _resume_scoped(function(next) {
			last = next;
		}, "__tests__/tags/store.marko/fn/$_return#0", $scope0_id)
	};
	_patch_let($scope0_id, "__tests__/tags/store.marko/fill/last#1", last);
	return $return;
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `${_w0}<p> </p><!><!>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&D l%c`)("");
const $setup = [
	[],
	[],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `0${_w0}&D l%c`)("")};${((_w0) => `${_w0}<p> </p><!><!>`)("")}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason(), $fg__input_title = _filled_guard($scope0_reason, 1), $fg__input_show = _filled_guard($scope0_reason, 2);
	const $scope0_id = _scope_id();
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, 1);
	let store = store_default({});
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/template.marko/var/store#0");
	_patch_child_end();
	_html(`<p>${_text_mark($scope0_id, "#text/2", store.last)}</p>`);
	_dynamic_tag($scope0_id, "#text/3", _client_renders($scope0_reason, 0) ? 0 : input.title && child_default, {
		show: input.show,
		on: store.set
	}, 8);
	(!_client_guard($scope0_reason, 1) || !_client_guard($scope0_reason, 2)) && _patch_render($scope0_id, "__tests__/template.marko/setup/input_title+input_show+store_set#1", (($fg__input_title ? " input_title" : "") + ($fg__input_show ? " input_show" : "")).slice(1));
	_scope($scope0_id, {
		input_title: input.title,
		input_show: input.show,
		store_set: _write_if($scope0_reason, 0) && store?.set,
		"#childScope/0": _existing_scope($childScope)
	}, "__tests__/template.marko", 0, {
		input_title: ["input.title"],
		input_show: ["input.show"],
		store_set: ["store.set", "2:8"]
	}) || ($fg__input_title && _patch_write($scope0_id, "PatchMarkedWrite:input_title", input.title, !_server_guard($scope0_reason, 1)), $fg__input_show && _patch_write($scope0_id, "PatchMarkedWrite:input_show", input.show, !_server_guard($scope0_reason, 2)));
}, 1);
