// template.marko
function boom(message) {
	throw new Error(message);
}
_shells({
	a2: "a2",
	a3: "a3 !a0; b%;<button>toggle</button><!><!>",
	a: "a;b%;<!><!><!>",
	a4: [[[[
		"Ta",
		"a3",
		"a2"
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
				let open = true;
				_html(`<button>toggle</button>${_el_mark($scope2_id, "a")}`);
				_if(() => {
					{
						const $scope4_id = _scope_id();
						_html(`<p>${_escape(boom("body"))}</p>`);
						_scope($scope4_id, {});
						return 0;
					}
				}, $scope2_id, "b", 1, 1, 0, 0, 1);
				_script($scope2_id, "a0");
				_patch_let($scope2_id, "a1", open);
				_scope($scope2_id, { c: open });
			}, void 0, (err) => {
				_scope_reason();
				const $scope3_id = _scope_id();
				_html(`<b>${_text_mark($scope3_id, "a", err.message, 1, 4, 0)}</b>`);
				_scope($scope3_id, {});
			}, 0, "a2", "a3");
			_write_if($scope0_reason, 0) && _scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a4"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
