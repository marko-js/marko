// template.marko
_shells({
	a: "a;b%;<!><!><!>",
	a1: "a1 !;D l%b%;<p> </p><!><!><!>",
	a3: "a3 a4!a0; D%b%;<button><!><!></button>",
	a5: "a5 a6;D%b%;<span><!><!></span>"
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_if(() => {
		if (input.show) {
			const $scope1_id = _scope_id();
			let sel = 1;
			_html(`<p>${_text_mark($scope1_id, "a", sel)}</p>`);
			_for_to(2, 1, 1, (n) => {
				const $scope2_id = _scope_id();
				_html(`<button>${_text_mark($scope2_id, "b", n === sel ? "*" : "")}${_text_mark($scope2_id, "c", n, 0, 0, 0)}</button>${_el_mark($scope2_id, "a")}`);
				_script($scope2_id, "a0");
				_scope($scope2_id, {
					M: n,
					_: _scope_with_id($scope1_id)
				});
			}, 0, $scope1_id, "b", 1, 1, 1, 0, 0, "a3", 0, 0);
			_for_of([{ id: 1 }, { id: 2 }], (item) => {
				const $scope3_id = _scope_id();
				_html(`<span>${_text_mark($scope3_id, "a", item.id === sel ? "*" : "")}${_text_mark($scope3_id, "b", item.id, 0, 0, 0)}</span>`);
				_scope($scope3_id, {
					M: item?.id,
					_: _scope_with_id($scope1_id)
				});
			}, "id", $scope1_id, "c", 1, 1, 1, 0, 0, "a5", 0, 0);
			_patch_let($scope1_id, "a2", sel);
			_scope($scope1_id, {});
			return 0;
		}
	}, $scope0_id, "a", 1, _write_guard($scope0_reason, 0), 1, 0, 0, ["a1"], $scope0_reason, 0);
	_scope($scope0_id, {});
}, 1);
