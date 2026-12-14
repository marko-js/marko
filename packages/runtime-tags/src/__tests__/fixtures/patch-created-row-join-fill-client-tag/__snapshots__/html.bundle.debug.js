// tags/plain-let.marko
const $template$2 = "";
const $walks$2 = "";
const $setup$2 = [[]];
_shells({ "__tests__/tags/plain-let.marko": "^__tests__/tags/plain-let.marko !," });
_stateful_return("__tests__/tags/plain-let.marko");
var plain_let_default = _template("__tests__/tags/plain-let.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let value = input.value;
	const $return = value;
	const $valueChange2 = _patch_bind($scope0_id, "PatchWrite:#TagVariableChange", _resume_scoped(function(next) {
		value = next;
	}, "__tests__/tags/plain-let.marko_0/valueChange", $scope0_id) || void 0, 0, 0);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "__tests__/tags/plain-let.marko_0_value#3/fill", value);
	_scope($scope0_id, { "#TagVariableChange": $valueChange2 }, "__tests__/tags/plain-let.marko", 0);
	_resume_branch($scope0_id);
	return $return;
});

// tags/row-list.marko
const $template$1 = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><button>+</button>`)("");
const $walks$1 = /*@__PURE__*/ ((_w0) => `0${_w0}&b%b b`)("");
const $setup$1 = [
	[],
	["__tests__/tags/row-list.marko_0"],
	["#childScope/0>", $setup$2]
];
_shells({
	"__tests__/tags/row-list.marko": [$setup$1, `;${((_w0) => `0${_w0}&b%b b`)("")};${((_w0) => `<!>${_w0}<!><button>+</button>`)("")}`],
	"__tests__/tags/row-list.marko_1*shell": "__tests__/tags/row-list.marko_1*shell;b%;<!><!><!>",
	"__tests__/tags/row-list.marko_2*shell": "__tests__/tags/row-list.marko_2*shell __tests__/tags/row-list.marko_2_bounty#0:9/subscribe;D ;<span> </span>"
});
var row_list_default = _template("__tests__/tags/row-list.marko", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_settled = _client_guard($scope0_reason, 2), $cg__input_type = _client_guard($scope0_reason, 1), $ui__input_tally = _unfilled_if($scope0_reason, 0), $sg__input_settled = _server_guard($scope0_reason, 2), $cg__input_tally = _client_guard($scope0_reason, 0), $fg__input_type = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_settled__closures;
	const $bounty__closures = new Set();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0, 1);
	let bounty = plain_let_default({ value: 1 });
	_var($scope0_id, "#scopeOffset/1", $childScope, "__tests__/tags/row-list.marko_0_bounty#9/var");
	_patch_child_end();
	_for_of(input.tally, (t) => {
		const $scope1_id = _scope_id(), $fg__input_tally = _filled_guard($scope0_reason, 0);
		$input_settled__closures ||= new Set();
		$fg__input_tally && _patch_write($scope1_id, "PatchMarkedWrite:t", t, !_server_guard($scope0_reason, 0));
		_if(() => {
			if (input.type) {
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "#text/0", t + bounty + input.settled)}</span>`);
				_unfilled_if($scope0_reason, 2) && ($cg__input_settled || $cg__input_tally || $cg__input_type) && _patch_subscribe($scope2_id, "__tests__/tags/row-list.marko_2_input_settled#0:8/subscribe");
				_patch_render($scope2_id, "__tests__/tags/row-list.marko_2_input_settled#0:8_bounty#0:9_t#1:2/setup", ((_filled_guard($scope0_reason, 2) ? " ^^input_settled" : "") + (_filled_guard($scope0_reason, 0) ? " ^t" : "")).slice(1));
				_subscribe($bounty__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_settled__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }, "__tests__/tags/row-list.marko", "3:4"), $cg__input_settled && "__tests__/tags/row-list.marko_2_input_settled#0:8/subscribe"), "__tests__/tags/row-list.marko_2_bounty#0:9/subscribe");
				return 0;
			}
		}, $scope1_id, "#text/0", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["__tests__/tags/row-list.marko_2*shell"], $scope0_reason, 1);
		$fg__input_tally && $cg__input_type && _patch_render($scope1_id, "__tests__/tags/row-list.marko_2_t#1:2/setup", "t");
		$cg__input_type && _patch_render($scope1_id, "__tests__/tags/row-list.marko_1_input_type#0:7/setup");
		_scope($scope1_id, {
			t,
			_: _scope_with_id($scope0_id)
		}, "__tests__/tags/row-list.marko", "2:2", { t: "2:6" });
	}, 0, $scope0_id, "#text/2", 1, 1, 1, 0, 0, "__tests__/tags/row-list.marko_1*shell", $scope0_reason, 0);
	_html(`<button>+</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/tags/row-list.marko_0");
	$fg__input_type && $cg__input_tally && _patch_render($scope0_id, "__tests__/tags/row-list.marko_1_input_type#0:7/setup", "input_type");
	_scope($scope0_id, {
		input_type: _write_if($scope0_reason, 0) && ($ui__input_tally || _unfilled_if($scope0_reason, 1)) && input.type,
		input_settled: (!$sg__input_settled || $ui__input_tally || $input_settled__closures) && input.settled,
		bounty,
		"#childScope/0": _existing_scope($childScope),
		"ClosureScopes:input_settled/11": _write_if($scope0_reason, 2) && $input_settled__closures,
		"ClosureScopes:bounty/12": $bounty__closures
	}, "__tests__/tags/row-list.marko", 0, {
		input_type: ["input.type"],
		input_settled: ["input.settled"],
		bounty: "1:12"
	}) || ($fg__input_type && $ui__input_tally && _patch_write($scope0_id, "PatchMarkedWrite:input_type", input.type, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && (!$sg__input_settled || $ui__input_tally || $input_settled__closures) && _patch_write($scope0_id, "PatchMarkedWrite:input_settled", input.settled, !$sg__input_settled) && ($cg__input_tally || $cg__input_type) && _patch_subscribers($scope0_id, "__tests__/tags/row-list.marko_0_input_settled#8/subscribers", "input_settled"));
});

// template.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<p></p><!><!>`)($template$1);
const $walks = /*@__PURE__*/ ((_w0) => `b/${_w0}& b%c`)($walks$1);
const $setup = [
	[],
	["__tests__/template.marko_0"],
	["#childScope/0>", $setup$1]
];
_shells({ "__tests__/template.marko": [$setup, `;${((_w0) => `b/${_w0}& b%c`)($walks$1)};${((_w0) => `<!>${_w0}<p></p><!><!>`)($template$1)}`] });
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id($scope0_id, "#childScope/0", 0);
	row_list_default({
		tally: input.tally,
		type: input.type,
		settled: input.settled
	});
	_patch_child_end();
	let more = false;
	_html(`<p></p>${_el_mark($scope0_id, "#p/1")}`);
	_if(() => {
		if (more) {
			const $scope1_id = _scope_id();
			_set_scope_reason(0);
			_patch_child(1, "#childScope/0");
			row_list_default({
				tally: [],
				type: "a",
				settled: 0
			});
			_patch_child_end();
			_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/2");
	_script($scope0_id, "__tests__/template.marko_0");
	_patch_let($scope0_id, "__tests__/template.marko_0_more#8/fill", more);
	_scope($scope0_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", 0);
}, 1);
