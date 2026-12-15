// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $goFn = input.fn;
	let [go] = _action($scope0_id, "__tests__/template.marko_0_$pattern#5/action");
	_html(`<button>go</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		$goFn,
		go
	}, "__tests__/template.marko", 0, {
		$goFn: 0,
		go: "1:10"
	});
}, 1);
