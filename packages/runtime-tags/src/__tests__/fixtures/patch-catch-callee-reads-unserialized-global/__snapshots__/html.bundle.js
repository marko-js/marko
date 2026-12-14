// tags/global-label.marko
const $setup$1 = [[]];
_shells({ b: "b;D ;<i> </i>" });
var global_label_default = _template("b", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $global$2 = $global();
	_html(`<i>${_text_mark($scope0_id, "a", $global$2.label, 1, 4, 0)}</i>`);
	_fill_global_subscribe("b0", $scope0_id);
	_scope($scope0_id, {});
});

// tags/other-label.marko
_shells({ c: "c,<u>other</u>" });
var other_label_default = _template("c", (input) => {
	_scope_reason();
	_scope_id();
	_html("<u>other</u>");
});

// template.marko
function boom() {
	throw new Error("boom");
}
const $setup = [[
	[
		"Ta",
		"a4",
		"a3"
	],
	[
		"Tb",
		"a7",
		"a6"
	],
	[
		"Tc",
		"a12",
		"a13"
	],
	[
		"Td",
		"a10",
		"a11"
	]
]];
_shells({
	a3: [[
		[],
		[],
		["a>", $setup$1]
	]],
	a6: "a6",
	a10: "a10;D ;<p> </p>",
	a11: "a11",
	a12: "a12;D ;<p> </p>",
	a13: "a13",
	a7: "a7;D ;<p> </p>",
	a4: "a4;D ;<p> </p>",
	a: [$setup, ";b%b%b%b%;<!><!><!><!><!><!>"],
	a9: "a9;D ;<b> </b>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $cg__input_fail = _client_guard($scope0_reason, 0), $wg__input_fail = _write_guard($scope0_reason, 0), $wi__input_fail = _write_if($scope0_reason, 0), $cg__input_other = _client_guard($scope0_reason, 1), $wg__input_other = _write_guard($scope0_reason, 1);
	const $scope0_id = _scope_id();
	const $input_fail__closures = /* @__PURE__ */ new Set();
	const $input_other__closures = /* @__PURE__ */ new Set();
	const $global$1 = $global();
	const Label = { content: _content("a0", () => {
		const $scope7_id = _scope_id();
		_scope_reason();
		_html(`<s>${_text_mark($scope7_id, "a", $global$1.label, 1, 4, 0)}</s>`);
		_fill_global_subscribe("a1", $scope7_id);
		_scope($scope7_id, {});
	}, $scope0_id) };
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_html(`<p>${_text_mark($scope1_id, "a", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a2", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope1_id, { _: $wi__input_fail && _scope_with_id($scope0_id) }), $cg__input_fail && "a2", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope1_id);
	}, void 0, () => {
		_scope_reason();
		const $scope9_id = _scope_id();
		const $childScope = _peek_scope_id($scope9_id, "a", 0);
		global_label_default({});
		_patch_child_end();
		_scope($scope9_id, { a: _existing_scope($childScope) });
	}, 0, "a3", "a4");
	_try($scope0_id, "b", () => {
		_scope_reason();
		const $scope2_id = _scope_id();
		_html(`<p>${_text_mark($scope2_id, "a", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope2_id, "a5", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope2_id, {
			_: $wi__input_fail && _scope_with_id($scope0_id),
			Ci: $wi__input_fail && 1
		}), $cg__input_fail && "a5", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope2_id);
	}, void 0, () => {
		_scope_reason();
		const $scope8_id = _scope_id();
		const $childScope2 = _peek_scope_id($scope8_id, "a", 1);
		Label.content({});
		_patch_child_end();
		_scope($scope8_id, { a: _existing_scope($childScope2) });
	}, 0, "a6", "a7");
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope4_id = _scope_id();
		_html(`<p>${_text_mark($scope4_id, "a", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope4_id, "a15", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope4_id, {
			_: $wi__input_fail && _scope_with_id($scope0_id),
			Ci: $wi__input_fail && 3
		}), $cg__input_fail && "a15", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope4_id);
	}, void 0, () => {
		_scope_reason();
		const $scope3_id = _scope_id();
		_if(() => {
			if (input.fail) {
				const $scope10_id = _scope_id();
				_html(`<b>${_text_mark($scope10_id, "a", $global$1.label, 1, 4, 0)}</b>`);
				_fill_global_subscribe("a8", $scope10_id);
				_scope($scope10_id, {});
				return 0;
			}
		}, $scope3_id, "a", 1, $wg__input_fail, 1, 0, 0, ["a9"], $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope3_id, "a14", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope3_id, {
			_: _scope_with_id($scope0_id),
			Ci: $wi__input_fail && 2
		}), $cg__input_fail && "a14", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope3_id);
	}, 0, "a13", "a12");
	_try($scope0_id, "d", () => {
		_scope_reason();
		const $scope6_id = _scope_id();
		_html(`<p>${_text_mark($scope6_id, "a", input.fail ? boom() : "ok", $wg__input_fail, $scope0_reason, 0)}</p>`);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope6_id, "a17", $cg__input_fail);
		_subscribe(_unfilled_if($scope0_reason, 0) && $input_fail__closures, _scope($scope6_id, {
			_: $wi__input_fail && _scope_with_id($scope0_id),
			Ci: $wi__input_fail && 4
		}), $cg__input_fail && "a17", $wg__input_fail);
		$wg__input_fail || _resume_branch($scope6_id);
	}, void 0, () => {
		_scope_reason();
		const $scope5_id = _scope_id();
		_dynamic_tag($scope5_id, "a", _client_renders($scope0_reason, 1) ? 0 : input.other ? other_label_default : global_label_default, {}, 22, 0, 0, $wg__input_other, $scope0_reason, 1);
		_unfilled_if($scope0_reason, 1) && _patch_subscribe($scope5_id, "a16", $cg__input_other);
		_subscribe(_unfilled_if($scope0_reason, 1) && $input_other__closures, _scope($scope5_id, { _: _scope_with_id($scope0_id) }), $cg__input_other && "a16", $wg__input_other);
		$wg__input_other || _resume_branch($scope5_id);
	}, 0, "a11", "a10");
	_scope($scope0_id, {
		g: input.fail,
		h: input.other,
		i: $wi__input_fail && $input_fail__closures,
		j: _write_if($scope0_reason, 1) && $input_other__closures
	}) || (_filled_guard($scope0_reason, 0) && _patch_write($scope0_id, "xg", input.fail, !_server_guard($scope0_reason, 0)) && _patch_subscribers($scope0_id, "a18", "g"), _filled_guard($scope0_reason, 1) && _patch_write($scope0_id, "xh", input.other, !_server_guard($scope0_reason, 1)) && _patch_subscribers($scope0_id, "a19", "h"));
}, 1);
