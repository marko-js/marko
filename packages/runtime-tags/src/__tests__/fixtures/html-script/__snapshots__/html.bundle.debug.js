// template.marko
var template_default = _template("__tests__/template.marko", (input) => {
	_scope_reason();
	const $scope0_id = _scope_id();
	let count = 0;
	_html(`<script${_attr_nonce()} type=importmap>${_escape_script(`
  {
    "imports": {
      "${_to_text(count)}": "https://markojs.com",
    }
  }
`)}<\/script>${_el_mark($scope0_id, "#script/0")}<div>${_text_mark($scope0_id, "#text/1", count)}</div>`);
	_script($scope0_id, "__tests__/template.marko/effect#0");
	_scope($scope0_id, { count }, "__tests__/template.marko", 0, { count: "1:6" });
}, 1);
