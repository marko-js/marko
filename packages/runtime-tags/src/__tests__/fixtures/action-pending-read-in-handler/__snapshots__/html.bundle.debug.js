// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let calls = 0;
	const $goFn = _resume_scoped(function() {
		calls++;
		return new Promise(() => {});
	}, "__tests__/template.marko_0/goFn2", $scope0_id);
	let [go, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#4/action");
	_html(`<a href=/next>${_text_mark($scope0_id, "#text/1", calls)}</a>${_el_mark($scope0_id, "#a/0")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		calls,
		$goFn,
		go,
		pending
	}, "__tests__/template.marko", 0, {
		calls: "1:6",
		$goFn: 0,
		go: "2:10",
		pending: "2:14"
	});
}, 1);
