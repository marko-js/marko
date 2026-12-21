// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let $rendered;
	let n = 0;
	_for_of(["ab", "cde"], (_, i) => {
		const $scope1_id = _scope_id();
		$rendered = 1;
		_html(`<div>${_escape(_)}:${_text_mark($scope1_id, "#text/2", n, 2)}</div>${_el_mark($scope1_id, "#div/0")}`);
		_script($scope1_id, "__tests__/template.marko/effect#0");
		_scope($scope1_id, {
			__length: _?.length,
			_: _scope_with_id($scope0_id)
		}, "__tests__/template.marko", "2:2", { __length: ["_.length", "2:6"] });
	}, 0, $scope0_id, "#text/0", 1, 0, 0, 0, 1);
	_scope($scope0_id, { n: $rendered && n }, "__tests__/template.marko", 0, { n: "1:6" });
	_resume_branch($scope0_id);
}, 1);
