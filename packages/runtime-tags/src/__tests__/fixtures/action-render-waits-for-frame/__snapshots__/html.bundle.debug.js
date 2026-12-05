// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	let [go, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#7/action");
	_html(`<a href=/next>${_text_mark($scope0_id, "#text/1", count)} ${_text_mark($scope0_id, "#text/2", pending ? "pending" : "idle", 2)}</a>${_el_mark($scope0_id, "#a/0")}<input>${_el_mark($scope0_id, "#input/3")}<button>${_text_mark($scope0_id, "#text/5", count)}</button>${_el_mark($scope0_id, "#button/4")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		count,
		go
	}, "__tests__/template.marko", 0, {
		count: "1:6",
		go: "2:10"
	});
}, 1);
