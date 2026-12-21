// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let loaded = "no";
	const handlers = { load: _resume_scoped(async function() {
		loaded = await Promise.resolve("yes");
	}, "__tests__/template.marko/fn/$handlers#0", $scope0_id) };
	_html(`<button>${_text_mark($scope0_id, "#text/1", loaded)}</button>${_el_mark($scope0_id, "#button/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/handlers_load#1");
	_scope($scope0_id, { handlers_load: handlers.load }, "__tests__/template.marko", 0, { handlers_load: ["handlers.load", "4:8"] });
}, 1);
