// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	const $scope0_reason = _scope_reason();
	const $scope0_id = _scope_id();
	let n = 0;
	const attrs = { onClick: _resume_scoped(function() {
		n++;
	}, "__tests__/template.marko/fn/$attrs#0", $scope0_id) };
	_dynamic_tag($scope0_id, "#text/0", input.tag, {
		...attrs,
		id: "spread"
	}, _content_resume("__tests__/template.marko/content#2", () => {
		const $scope1_id = _scope_id();
		_scope_reason();
		_html("spread");
	}, $scope0_id));
	_dynamic_tag($scope0_id, "#text/1", input.tag, {
		onClick: _resume_scoped(function() {
			n += 10;
		}, "__tests__/template.marko/fn/$onClick#1", $scope0_id),
		id: "inline"
	}, _content_resume("__tests__/template.marko/content#3", () => {
		const $scope2_id = _scope_id();
		_scope_reason();
		_html("inline");
	}, $scope0_id));
	_dynamic_tag($scope0_id, "#text/2", input.tag, {
		...attrs,
		id: "aliased"
	}, _content_resume("__tests__/template.marko/content#4", () => {
		const $scope3_id = _scope_id();
		_scope_reason();
		_html("aliased");
	}, $scope0_id));
	_html(`<div>${_text_mark($scope0_id, "#text/3", n)}</div>`);
	_scope($scope0_id, {
		input_tag: input.tag,
		n,
		attrs: _write_if($scope0_reason, 0) && attrs
	}, "__tests__/template.marko", 0, {
		input_tag: ["input.tag"],
		n: "1:6",
		attrs: "2:8"
	});
}, 1);
