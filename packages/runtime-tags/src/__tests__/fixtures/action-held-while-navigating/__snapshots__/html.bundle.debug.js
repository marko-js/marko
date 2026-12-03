// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let go = _action($scope0_id, "__tests__/template.marko_0_go#4/action");
	let save = _action($scope0_id, "__tests__/template.marko_0_save#6/action");
	_html(`<a href=/next>${_text_mark($scope0_id, "#text/1", go.pending ? "going" : "idle")}</a>${_el_mark($scope0_id, "#a/0")}<form method=POST action=/save><button>${_text_mark($scope0_id, "#text/3", save.pending ? "saving" : "save")}</button></form>${_el_mark($scope0_id, "#form/2")}`);
	_script($scope0_id, "__tests__/template.marko_0_save#6");
	_script($scope0_id, "__tests__/template.marko_0_go#4");
	_scope($scope0_id, {
		go,
		save
	}, "__tests__/template.marko", 0, {
		go: "1:9",
		save: "2:9"
	});
}, 1);
