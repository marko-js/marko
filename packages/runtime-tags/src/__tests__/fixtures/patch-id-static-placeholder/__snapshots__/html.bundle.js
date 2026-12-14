// tags/field.marko
_shells({ b: "b; D l ;<label> </label><input>" });
var field_default = _template("b", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	const uid = input.uid || _id("A");
	_html(`<label${_attr("for", uid, $scope0_id, "a", $scope0_reason, 1)}>${_text_mark($scope0_id, "b", input.name, _write_guard($scope0_reason, 2), $scope0_reason, 2)}</label>${_el_mark($scope0_id, "a", _write_guard($scope0_reason, 1))}<input${_attr("id", uid, $scope0_id, "c", $scope0_reason, 1)}${_attr("aria-describedby", input.heading, $scope0_id, "c", $scope0_reason, 3)}>${_el_mark($scope0_id, "c", _write_guard($scope0_reason, 0))}`);
	_scope($scope0_id, {});
});

// template.marko
const $setup = [[[
	"Ta",
	"a3",
	"",
	"a1"
]]];
_shells({
	a2: "a2;D ;<p> </p>",
	a3: [[[["Pa", "a2"]]], ";b%;<!><!><!>"],
	a: [$setup, ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason(), $wi__input_promise = _write_if($scope0_reason, 0);
	const $scope0_id = _scope_id();
	const $input_promise__closures = /* @__PURE__ */ new Set();
	_try($scope0_id, "a", () => {
		_scope_reason();
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", input.promise, (value) => {
			const $scope13_id = _scope_id();
			_html(`<p>${_text_mark($scope13_id, "a", value, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</p>`);
			_scope($scope13_id, {});
		}, 1, 0, 1, 0, $scope0_reason, 0);
		_unfilled_if($scope0_reason, 0) && _patch_subscribe($scope1_id, "a0", 1);
		$wi__input_promise && _subscribe(_unfilled_if($scope0_reason, 0) && $input_promise__closures, _scope($scope1_id, { _: _scope_with_id($scope0_id) }), _client_guard($scope0_reason, 0) && "a0", 0);
		$wi__input_promise && _resume_branch($scope1_id);
	}, () => {
		_scope_reason();
		_scope_id();
		forOf([0, 1], (i) => {
			_scope_id();
			_scope_id();
			_set_scope_reason(0);
			_patch_child(0);
			field_default({ name: "loading" });
			_patch_child_end();
		});
		forIn({
			a: 0,
			b: 1
		}, (i) => {
			_scope_id();
			_scope_id();
			_set_scope_reason(0);
			_patch_child(1);
			field_default({ name: "loading" });
			_patch_child_end();
		});
		forTo(1, 0, 1, (i) => {
			_scope_id();
			_scope_id();
			_set_scope_reason(0);
			_patch_child(2);
			field_default({ name: "loading" });
			_patch_child_end();
		});
		forUntil(2, 0, 1, (i) => {
			_scope_id();
			_scope_id();
			_set_scope_reason(0);
			_patch_child(3);
			field_default({ name: "loading" });
			_patch_child_end();
		});
		forOf([0, 1], (g) => {
			_scope_id();
			forOf([0, 1], (i) => {
				_scope_id();
				_set_scope_reason(0);
				_patch_child(4);
				field_default({ name: "nested" });
				_patch_child_end();
			});
		});
	}, void 0, "a1");
	_scope($scope0_id, { e: $wi__input_promise && _unfilled_if($scope0_reason, 0) && $input_promise__closures });
}, 1);
