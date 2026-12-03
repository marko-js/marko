// tags/tracker.marko
var tracker_default = _template("b", (input) => {
	_scope_reason();
	_scope_id();
	_shared("b1", () => {
		const $scope1_id = _scope_id();
		_script($scope1_id, "b0", 0);
	});
	_html("<span>tracked</span>");
});

// template.marko
var template_default = _template("a", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	tracker_default({});
	tracker_default({});
	_if(() => {}, $scope0_id, "c", 1, 1, 0, 0, 1);
	_html(`<button>show</button>${_el_mark($scope0_id, "d")}`);
	_script($scope0_id, "a0");
	_scope($scope0_id, {});
}, 1);
