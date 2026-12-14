// tags/plain-let.marko
const $setup$2 = [[]];
_shells({ b: "b !," });
_stateful_return("b");
var plain_let_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let value = input.value;
	const $return = value;
	const $valueChange2 = _patch_bind($scope0_id, "wU", _resume_scoped(function(next) {
		value = next;
	}, "b0", $scope0_id) || void 0, 0, 0);
	_filled_guard($scope0_reason, 0) && _patch_let($scope0_id, "b1", value);
	_scope($scope0_id, { U: $valueChange2 });
	_resume_branch($scope0_id);
	return $return;
});

// tags/row-list.marko
const $template = /*@__PURE__*/ ((_w0) => `<!>${_w0}<!><button>+</button>`)("");
const $walks = /*@__PURE__*/ ((_w0) => `0${_w0}&b%b b`)("");
const $setup$1 = [
	[],
	["c8"],
	["a>", $setup$2]
];
_shells({
	c: [$setup$1, `;${((_w0) => `0${_w0}&b%b b`)("")};${((_w0) => `<!>${_w0}<!><button>+</button>`)("")}`],
	c5: "c5;b%;<!><!><!>",
	c4: "c4 c3;D ;<span> </span>"
});
var row_list_default = _template("c", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_settled = _client_guard($scope0_reason, 2), $cg__input_type = _client_guard($scope0_reason, 1), $ui__input_tally = _unfilled_if($scope0_reason, 0), $sg__input_settled = _server_guard($scope0_reason, 2), $cg__input_tally = _client_guard($scope0_reason, 0), $fg__input_type = _filled_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	let $input_settled__closures;
	const $bounty__closures = /* @__PURE__ */ new Set();
	_set_scope_reason(0);
	const $childScope = _peek_scope_id($scope0_id, "a", 0, 1);
	let bounty = plain_let_default({ value: 1 });
	_var($scope0_id, "b", $childScope, "c0");
	_patch_child_end();
	_for_of(input.tally, (t) => {
		const $scope1_id = _scope_id(), $fg__input_tally = _filled_guard($scope0_reason, 0);
		$input_settled__closures ||= /* @__PURE__ */ new Set();
		$fg__input_tally && _patch_write($scope1_id, "xc", t, !_server_guard($scope0_reason, 0));
		_if(() => {
			if (input.type) {
				const $scope2_id = _scope_id();
				_html(`<span>${_text_mark($scope2_id, "a", t + bounty + input.settled)}</span>`);
				_unfilled_if($scope0_reason, 2) && ($cg__input_settled || $cg__input_tally || $cg__input_type) && _patch_subscribe($scope2_id, "c1");
				_patch_render($scope2_id, "c2", ((_filled_guard($scope0_reason, 2) ? " ^^i" : "") + (_filled_guard($scope0_reason, 0) ? " ^c" : "")).slice(1));
				_subscribe($bounty__closures, _subscribe(_unfilled_if($scope0_reason, 2) && $input_settled__closures, _scope($scope2_id, { _: _scope_with_id($scope1_id) }), $cg__input_settled && "c1"), "c3");
				return 0;
			}
		}, $scope1_id, "a", 1, _write_guard($scope0_reason, 1), 1, 0, 0, ["c4"], $scope0_reason, 1);
		$fg__input_tally && $cg__input_type && _patch_render($scope1_id, "c6", "c");
		$cg__input_type && _patch_render($scope1_id, "c7");
		_scope($scope1_id, {
			c: t,
			_: _scope_with_id($scope0_id)
		});
	}, 0, $scope0_id, "c", 1, 1, 1, 0, 0, "c5", $scope0_reason, 0);
	_html(`<button>+</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "c8");
	$fg__input_type && $cg__input_tally && _patch_render($scope0_id, "c7", "h");
	_scope($scope0_id, {
		h: _write_if($scope0_reason, 0) && ($ui__input_tally || _unfilled_if($scope0_reason, 1)) && input.type,
		i: (!$sg__input_settled || $ui__input_tally || $input_settled__closures) && input.settled,
		j: bounty,
		a: _existing_scope($childScope),
		l: _write_if($scope0_reason, 2) && $input_settled__closures,
		m: $bounty__closures
	}) || ($fg__input_type && $ui__input_tally && _patch_write($scope0_id, "xh", input.type, !_server_guard($scope0_reason, 1)), _filled_guard($scope0_reason, 2) && (!$sg__input_settled || $ui__input_tally || $input_settled__closures) && _patch_write($scope0_id, "xi", input.settled, !$sg__input_settled) && ($cg__input_tally || $cg__input_type) && _patch_subscribers($scope0_id, "c9", "i"));
});

// template.marko
const $setup = [
	[],
	["a0"],
	["a>", $setup$1]
];
_shells({ a: [$setup, `;${((_w0) => `b/${_w0}& b%c`)($walks)};${((_w0) => `<!>${_w0}<p></p><!><!>`)($template)}`] });
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_set_scope_reason(_updates_from($scope0_reason, 0) << 1 | _updates_from($scope0_reason, 1) << 3 | _updates_from($scope0_reason, 2) << 5);
	const $childScope = _peek_scope_id($scope0_id, "a", 0);
	row_list_default({
		tally: input.tally,
		type: input.type,
		settled: input.settled
	});
	_patch_child_end();
	let more = false;
	_html(`<p></p>${_el_mark($scope0_id, "b")}`);
	_if(() => {}, $scope0_id, "c");
	_script($scope0_id, "a0");
	_patch_let($scope0_id, "a1", more);
	_scope($scope0_id, { a: _existing_scope($childScope) });
}, 1);
