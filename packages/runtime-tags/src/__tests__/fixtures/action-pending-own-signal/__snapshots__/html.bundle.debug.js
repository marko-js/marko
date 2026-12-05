// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let [go, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#5/action");
	_html(`<a href=/next>${_text_mark($scope0_id, "#text/1", pending ? "going" : "idle")}</a>${_el_mark($scope0_id, "#a/0")}`);
	_script($scope0_id, "__tests__/template.marko_0_input_auto#4_go#6");
	_script($scope0_id, "__tests__/template.marko_0_go#6");
	_scope($scope0_id, {
		input_auto: input.auto,
		go
	}, "__tests__/template.marko", 0, {
		input_auto: ["input.auto"],
		go: "1:10"
	});
}, 1);
