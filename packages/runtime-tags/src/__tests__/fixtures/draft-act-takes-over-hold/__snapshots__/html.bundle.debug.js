// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let d = "source";
	const $waitFn = _resume_scoped(function() {
		d = "waiting";
		return new Promise((resolve) => globalThis.settle = resolve);
	}, "__tests__/template.marko_0/waitFn2", $scope0_id);
	let [wait] = _action($scope0_id, "__tests__/template.marko_0_$pattern#6/action");
	const $stayFn = _resume_scoped(function() {
		d = "staying";
	}, "__tests__/template.marko_0/stayFn2", $scope0_id);
	let [stay] = _action($scope0_id, "__tests__/template.marko_0_$pattern2#9/action");
	_html(`<p>${_text_mark($scope0_id, "#text/0", d)}</p><button>wait</button>${_el_mark($scope0_id, "#button/1")}<button>stay</button>${_el_mark($scope0_id, "#button/2")}`);
	_script($scope0_id, "__tests__/template.marko_0_stay#10");
	_script($scope0_id, "__tests__/template.marko_0_wait#7");
	_scope($scope0_id, {
		d,
		$waitFn,
		wait,
		$stayFn,
		stay
	}, "__tests__/template.marko", 0, {
		d: "1:8",
		$waitFn: 0,
		wait: "2:10",
		$stayFn: 0,
		stay: "6:10"
	});
}, 1);
