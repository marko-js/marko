// tags/child.marko
var child_default = _template("__tests__/tags/child.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	_portal_anchor();
	_script($scope0_id, "__tests__/tags/child.marko_0_input_onHit#2", 0);
	_scope($scope0_id, { input_onHit: input.onHit }, "__tests__/tags/child.marko", 0, { input_onHit: ["input.onHit"] });
	_resume_branch($scope0_id);
});

// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let show = true;
	let hits = 0;
	_if(() => {
		if (show) {
			const $scope1_id = _scope_id();
			const $childScope = _peek_scope_id();
			child_default({ onHit: _resume_scoped(function() {
				hits++;
			}, "__tests__/template.marko_1/onHit", $scope1_id) });
			_scope($scope1_id, { "#childScope/0": _existing_scope($childScope) }, "__tests__/template.marko", "3:2");
			return 0;
		}
	}, $scope0_id, "#text/0");
	_html(`<button id=hit>Hit</button><button id=toggle>Toggle</button>${_el_mark($scope0_id, "#button/1")}<output>${_text_mark($scope0_id, "#text/2", hits)}</output>`);
	_script($scope0_id, "__tests__/template.marko_0");
	_scope($scope0_id, {
		show,
		hits
	}, "__tests__/template.marko", 0, {
		show: "1:6",
		hits: "2:6"
	});
}, 1);
