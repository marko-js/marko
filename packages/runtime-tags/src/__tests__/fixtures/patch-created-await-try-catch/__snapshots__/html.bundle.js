// template.marko
let renders = 0;
function load() {
	renders++;
	return renders === 2 || renders === 3 ? rejectAfter(/* @__PURE__ */ new Error("boom")) : resolveAfter("done");
}
_shells({
	a4: "a4;D ;<span> </span>",
	a1: "a1",
	a2: [[[["Pa", "a4"]]], ";b%;<!><!><!>"],
	a: "a;b%;<!><!><!>",
	a3: [[[[
		"Ta",
		"a2",
		"a1",
		"a0"
	]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			_try($scope1_id, "a", () => {
				_scope_reason();
				const $scope2_id = _scope_id();
				_await($scope2_id, "a", load(), (value) => {
					const $scope5_id = _scope_id();
					_html(`<span>${_text_mark($scope5_id, "a", value, 0, 0, 0)}</span>`);
					_scope($scope5_id, {});
				}, 1, 0, 0, 0, 0, 0);
			}, () => {
				_scope_reason();
				_scope_id();
				_html("<em>loading</em>");
			}, (err) => {
				_scope_reason();
				const $scope4_id = _scope_id();
				_html(`<b>${_text_mark($scope4_id, "a", err.message, 1, 4, 0)}</b>`);
				_scope($scope4_id, {});
			}, "a0", "a1", "a2");
			_write_if($scope0_reason, 0) && _scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a3"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
