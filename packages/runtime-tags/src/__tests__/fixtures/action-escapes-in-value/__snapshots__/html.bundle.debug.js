// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let [go, pending] = _action($scope0_id, "__tests__/template.marko_0_$pattern#2/action");
	const all = {
		go,
		pending
	};
	_html(`<a href=/next>${_text_mark($scope0_id, "#text/1", all.pending ? "going" : "idle")}</a>${_el_mark($scope0_id, "#a/0")}`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, { all }, "__tests__/template.marko", 0, { all: "2:8" });
}, 1);
