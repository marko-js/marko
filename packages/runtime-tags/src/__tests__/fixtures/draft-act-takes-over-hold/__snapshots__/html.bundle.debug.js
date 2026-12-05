// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let d = "source";
	const $navigateFn = _resume_scoped(function() {
		d = "navigating";
	}, "__tests__/template.marko_0/navigateFn2", $scope0_id);
	let [navigate] = _action($scope0_id, "__tests__/template.marko_0_$pattern#6/action");
	const $stayFn = _resume_scoped(function() {
		d = "staying";
	}, "__tests__/template.marko_0/stayFn2", $scope0_id);
	let [stay] = _action($scope0_id, "__tests__/template.marko_0_$pattern2#9/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", d)}</p><a href=/next>navigate</a>${_el_mark($scope0_id, "#a/1")}<button>stay</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0_stay#10");
	_script($scope0_id, "__tests__/template.marko_0_navigate#7");
	_scope($scope0_id, {
		d,
		$navigateFn,
		navigate,
		$stayFn,
		stay
	}, "__tests__/template.marko", 0, {
		d: "1:8",
		$navigateFn: 0,
		navigate: "2:10",
		$stayFn: 0,
		stay: "3:10"
	});
}, 1);
