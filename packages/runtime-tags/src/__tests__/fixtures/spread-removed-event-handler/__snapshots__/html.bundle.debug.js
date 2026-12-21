// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let phase = 0;
	let log = "";
	const attrs = phase === 0 ? {
		onClick: _resume_scoped(function() {
			phase = 1;
		}, "__tests__/template.marko/fn/$attrs#0", $scope0_id),
		onMouseOver: _resume_scoped(function() {
			log = `${log}M`;
		}, "__tests__/template.marko/fn/$attrs2#1", $scope0_id)
	} : { onClick: _resume_scoped(function() {
		phase = 0;
	}, "__tests__/template.marko/fn/$attrs3#2", $scope0_id) };
	_html(`<div${_attrs(attrs, "#div/0", $scope0_id, "div")}>${_text_mark($scope0_id, "#text/1", phase)}:${_text_mark($scope0_id, "#text/2", log, 2)}</div>${_el_mark($scope0_id, "#div/0")}`);
	_script($scope0_id, "__tests__/template.marko/effect/attrs#3");
	_scope($scope0_id, {
		phase,
		log
	}, "__tests__/template.marko", 0, {
		phase: "3:6",
		log: "4:6",
		"EventAttributes:#div/0": ["...attrs", "9:9"]
	});
}, 1);
