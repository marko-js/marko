// tags/note.marko
_shells({ b: "b;D ;<span> </span>" });
var note_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason(), $wg__input_label = _write_guard($scope0_reason, 0), $fg__input_label = _filled_guard($scope0_reason, 0);
	const $scope0_id = _scope_id();
	_html(`<span>${_text_mark($scope0_id, "a", input.label, $wg__input_label, $scope0_reason, 0)}</span>`);
	_script($scope0_id, "b0", $wg__input_label, $fg__input_label);
	_scope($scope0_id, { d: input.label }) || $fg__input_label && _patch_write($scope0_id, "xd", input.label, !_server_guard($scope0_reason, 0));
	$wg__input_label || _resume_branch($scope0_id);
});

// template.marko
const $setup = [[[
	"Ta",
	"a6",
	"",
	"a2"
], ["Pb", "a3"]]];
_shells({
	a3: "a3;D ;<p> </p>",
	a4: "a4; ; ",
	a5: "a5;D ;<p> </p>",
	a0: "a0",
	a1: [[[["Pa", "a5"], ["Pb", "a4"]]], ";b%b%;<!><!><!><!>"],
	a6: [[[[
		"Ta",
		"a1",
		"a0"
	]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%b%;<!><!><!><!>"]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_try($scope1_id, "a", () => {
			_scope_reason();
			const $scope3_id = _scope_id();
			_await($scope3_id, "a", resolveAfter("a", 1), (v) => {
				const $scope5_id = _scope_id();
				_html(`<p>${_text_mark($scope5_id, "a", v, 0, 0, 0)}</p>`);
				_scope($scope5_id, {});
			}, 1, 0, 1, 0, 0, 0);
			_await($scope3_id, "b", rejectAfter(/* @__PURE__ */ new Error("nope"), 2), (v) => {
				const $scope6_id = _scope_id();
				_html(_text_mark($scope6_id, "a", v, 0, 0, 0));
				_scope($scope6_id, {});
			}, 1, 0, 1, 0, 0, 0);
		}, void 0, (err) => {
			_scope_reason();
			const $scope4_id = _scope_id();
			_html(`<b>${_text_mark($scope4_id, "a", err.message, 1, 4, 0)}</b>`);
			_scope($scope4_id, {});
		}, 0, "a0", "a1");
	}, () => {
		_scope_reason();
		_scope_id();
		_set_scope_reason(0);
		_patch_child(0);
		note_default({ label: "placeholder" });
		_patch_child_end();
	}, void 0, "a2");
	_await($scope0_id, "b", resolveAfter("after", 3), (v) => {
		const $scope7_id = _scope_id();
		_html(`<p>${_text_mark($scope7_id, "a", v, 0, 0, 0)}</p>`);
		_scope($scope7_id, {});
	}, 1, 0, 1, 0, 0, 0);
}, 1);
