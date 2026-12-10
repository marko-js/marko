// template.marko
_shells({
	a1: "a1;D ;<em> </em>",
	a: "a !a2;D%b ;<main><!><button>interactive</button></main>",
	a0: [[[["Pa", "a1"]]], ";b%;<!><!><!>"]
});
var template_default = _template("a", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	_html("<main>");
	_for_of(input.items, (item) => {
		const $scope1_id = _scope_id();
		_await($scope1_id, "a", item.promise, (value) => {
			const $scope2_id = _scope_id();
			_html(`<em>${_text_mark($scope2_id, "a", value, _write_guard($scope0_reason, 0), $scope0_reason, 0)}</em>`);
			_scope($scope2_id, {});
		}, 1, 0, 0, 0, $scope0_reason, 0);
		_write_if($scope0_reason, 0) && _scope($scope1_id, {});
	}, "id", $scope0_id, "a", 1, 1, 1, 0, 0, "a0", $scope0_reason, 0);
	_html(`<button>interactive</button>${_el_mark($scope0_id, "b")}</main>`);
	_script($scope0_id, "a2");
	_scope($scope0_id, {});
}, 1);
