// template.marko
function $goFn2() {
	return new Promise(() => {});
}
_resume("__tests__/template.marko_0/goFn2", $goFn2);
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	const $goFn = $goFn2;
	let [go, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#6/action");
	_html(`<a href=/next>${_text_mark($scope0_id, "#text/1", pending ? "going" : "idle")}</a>${_el_mark($scope0_id, "#a/0")}`);
	_script($scope0_id, "__tests__/template.marko_0_input_auto#4_go#7");
	_script($scope0_id, "__tests__/template.marko_0_go#7");
	_scope($scope0_id, {
		input_auto: input.auto,
		$goFn,
		go
	}, "__tests__/template.marko", 0, {
		input_auto: ["input.auto"],
		$goFn: 0,
		go: "1:10"
	});
}, 1);
