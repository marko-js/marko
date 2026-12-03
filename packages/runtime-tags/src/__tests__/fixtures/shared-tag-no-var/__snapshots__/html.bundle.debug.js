// tags/tracker.marko
var tracker_default = _template("__tests__/tags/tracker.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $shared = _shared("__tests__/tags/tracker.marko_0_#shared#0/shared", () => {
		const $scope1_id = _scope_id();
		_script($scope1_id, "__tests__/tags/tracker.marko_1", 0);
	});
	_html("<span>tracked</span>");
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = false;
	tracker_default({});
	tracker_default({});
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			tracker_default({});
			_scope($scope1_id, {}, "__tests__/template.marko", "4:2");
			return 0;
		}
	}, $scope0_id, "#text/2", 1, 1, 0, 0, 1);
	_html(`<button>show</button>${_el_mark($scope0_id, "#button/3")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {}, "__tests__/template.marko", 0);
}, 1);
