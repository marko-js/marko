// tags/note.marko
const $template = "<span> </span>";
const $setup$1 = [[]];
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
	"Tc",
	"a9",
	"",
	"a3"
]], ["a4"]];
_shells({
	a6: [[
		["a0", "a10"],
		[],
		["a>", $setup$1]
	], `;${/*@__PURE__*/ ((_w0) => `/${_w0}&`)("D l")};${$template}`],
	a7: [[[["Pa", "a6"]]], ";b%;<!><!><!>"],
	a8: [[[[
		"Tc",
		"a7",
		"",
		"a1"
	], "a2"]], ";D%c%l%;<p><!> <!></p><!><!>"],
	a9: [[[["Pa", "a8"]]], ";b%;<!><!><!>"],
	a: [$setup, "; Db%l%;<button>clicks <!></button><!><!>"]
});
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $clicks__closures = /* @__PURE__ */ new Set();
	let clicks = 0;
	_html(`<button>clicks ${_text_mark($scope0_id, "b", clicks, 2)}</button>${_el_mark($scope0_id, "a")}`);
	_try($scope0_id, "c", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", resolveAfter("outer", 2), (outer) => {
			const $scope2_id = _scope_id();
			_html(`<p>${_text_mark($scope2_id, "a", outer, 0, 0, 0)} ${_text_mark($scope2_id, "b", clicks, 2)}</p>`);
			_try($scope2_id, "c", () => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_await($scope3_id, "a", resolveAfter("inner", 4), (inner) => {
					const $scope4_id = _scope_id();
					_set_scope_reason(2);
					const $childScope = _peek_scope_id($scope4_id, "a", 2);
					note_default({ label: `${inner} ${clicks}` });
					_patch_child_end();
					_patch_write($scope4_id, "wc", inner, 1);
					_subscribe($clicks__closures, _scope($scope4_id, {
						c: inner,
						a: _existing_scope($childScope),
						Ce: 1
					}), "a0", 0);
					_resume_branch($scope4_id);
				}, 1, 0, 1, 0, 0, 0);
				_scope($scope3_id, { _: _scope_with_id($scope2_id) });
			}, () => {
				_scope_reason();
				_scope_id();
				_set_scope_reason(0);
				_patch_child(1);
				note_default({ label: "inner placeholder" });
				_patch_child_end();
			}, void 0, "a1");
			_subscribe($clicks__closures, _scope($scope2_id, {}), "a2");
		}, 1, 0, 1, 0, 0, 0);
		_scope($scope1_id, { _: _scope_with_id($scope0_id) });
	}, () => {
		_scope_reason();
		_scope_id();
		_set_scope_reason(0);
		_patch_child(0);
		note_default({ label: "outer placeholder" });
		_patch_child_end();
	}, void 0, "a3");
	_script($scope0_id, "a4");
	_patch_let($scope0_id, "a5", clicks);
	_scope($scope0_id, {
		d: clicks,
		e: $clicks__closures
	});
}, 1);
