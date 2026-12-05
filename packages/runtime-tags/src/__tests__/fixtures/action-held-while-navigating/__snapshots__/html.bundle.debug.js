// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let [go, goPending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#4/action");
	let [save, savePending] = _action($scope0_id, "__tests__/template.marko_0_$pattern2#7/action");
	_html(`<a href=/next>${_text_mark($scope0_id, "#text/1", goPending ? "going" : "idle")}</a>${_el_mark($scope0_id, "#a/0")}<form method=POST action=/save><button>${_text_mark($scope0_id, "#text/3", savePending ? "saving" : "save")}</button></form>${_el_mark($scope0_id, "#form/2")}`);
	_script($scope0_id, "__tests__/template.marko_0_save#8");
	_script($scope0_id, "__tests__/template.marko_0_go#5");
	_scope($scope0_id, {
		go,
		save
	}, "__tests__/template.marko", 0, {
		go: "1:10",
		save: "2:10"
	});
}, 1);
